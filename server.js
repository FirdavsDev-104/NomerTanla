import 'dotenv/config';
import crypto from 'node:crypto';
import https from 'node:https';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { getDb } from './database/db.js';
import { UZ_REGIONS, hashPassword, seedDatabase, verifyPassword } from './database/seed.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000;
const DEFAULT_FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1000&q=80';

const db = getDb();
seedDatabase(db);

const IS_SERVERLESS = Boolean(
  process.env.NETLIFY || process.env.AWS_LAMBDA_FUNCTION_NAME || process.env.LAMBDA_TASK_ROOT
);

const app = express();
app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use(express.json({ limit: '512kb' }));

// Normalize Netlify Function paths so /api/* routes match identically in local Node & Netlify
app.use((req, _res, next) => {
  if (req.url.startsWith('/.netlify/functions/api')) {
    const rest = req.url.slice('/.netlify/functions/api'.length) || '/';
    req.url = rest.startsWith('/api') ? rest : `/api${rest.startsWith('/') ? rest : `/${rest}`}`;
  } else if (IS_SERVERLESS && !req.url.startsWith('/api') && req.url !== '/' && !req.url.endsWith('.html') && !req.url.endsWith('.css') && !req.url.endsWith('.js')) {
    req.url = `/api${req.url.startsWith('/') ? req.url : `/${req.url}`}`;
  }
  next();
});

// Security headers suitable for AI Studio iframe & standalone browsers
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  next();
});

// Simple sliding-window in-memory rate limiter
const rateBuckets = new Map();
function rateLimit(maxRequests, windowMs) {
  return (req, res, next) => {
    const key = `${req.ip || 'unknown'}:${req.baseUrl || req.path}`;
    const now = Date.now();
    let bucket = rateBuckets.get(key);
    if (!bucket || now > bucket.resetAt) {
      bucket = { count: 0, resetAt: now + windowMs };
    }
    bucket.count += 1;
    rateBuckets.set(key, bucket);
    if (rateBuckets.size > 5000) {
      for (const [k, b] of rateBuckets.entries()) {
        if (now > b.resetAt) rateBuckets.delete(k);
      }
    }
    if (bucket.count > maxRequests) {
      return res.status(429).json({ error: 'Too many requests. Please wait a moment and try again.' });
    }
    next();
  };
}

// Helpers
function sanitizeString(val, maxLen = 200) {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function isValidHttpUrl(str) {
  if (!str || typeof str !== 'string') return false;
  try {
    const u = new URL(str.trim());
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

function formatUZS(amount) {
  return Number(amount || 0).toLocaleString('en-US') + ' UZS';
}

function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function createSession(role, userId, username) {
  const token = crypto.randomBytes(32).toString('hex');
  const tokenHash = hashToken(token);
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS).toISOString();
  db.prepare('DELETE FROM sessions WHERE expires_at < ?').run(new Date().toISOString());
  db.prepare(
    'INSERT INTO sessions (token_hash, role, user_id, username, expires_at) VALUES (?, ?, ?, ?, ?)'
  ).run(tokenHash, role, userId, username, expiresAt);
  return token;
}

function readBearerToken(req) {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) return '';
  return auth.slice(7).trim();
}

function getSessionFromReq(req, expectedRole = null) {
  const token = readBearerToken(req);
  if (!token) return null;
  const row = db
    .prepare('SELECT token_hash, role, user_id, username, expires_at FROM sessions WHERE token_hash = ?')
    .get(hashToken(token));
  if (!row) return null;
  if (new Date(row.expires_at).getTime() < Date.now()) {
    db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(row.token_hash);
    return null;
  }
  if (expectedRole && row.role !== expectedRole) return null;
  return row;
}

function requireCustomer(req, res, next) {
  const session = getSessionFromReq(req, 'customer');
  if (!session) {
    return res.status(401).json({ error: 'Authentication required.' });
  }
  const customer = db
    .prepare('SELECT id, full_name, phone, email, city, created_at FROM customers WHERE id = ?')
    .get(session.user_id);
  if (!customer) {
    return res.status(401).json({ error: 'Customer account not found.' });
  }
  req.customer = customer;
  req.sessionRow = session;
  next();
}

function requireAdmin(req, res, next) {
  const session = getSessionFromReq(req, 'admin');
  if (!session) {
    return res.status(401).json({ error: 'Admin authentication required.' });
  }
  req.adminSession = session;
  next();
}

function isEnvAdminActive() {
  return Boolean(process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length > 0);
}

function safeEqualText(a, b) {
  const bufA = Buffer.from(String(a));
  const bufB = Buffer.from(String(b));
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

// Official Telegram Bot API HTTPS Delivery
function isTelegramConfigured() {
  const token = (process.env.TELEGRAM_BOT_TOKEN || '').trim();
  const channel = (process.env.TELEGRAM_CHANNEL_ID || '').trim();
  if (!token || token === 'YOUR_NEW_BOT_TOKEN' || token.includes('YOUR_')) return false;
  if (!channel || channel.includes('YOUR_')) return false;
  return true;
}

async function sendTelegramNotification(eventType, messageText) {
  const configured = isTelegramConfigured();
  if (!configured) {
    db.prepare(
      'INSERT INTO telegram_logs (event_type, message_text, delivered, mode, error_message) VALUES (?, ?, 0, ?, ?)'
    ).run(
      eventType,
      messageText,
      'preview',
      'TELEGRAM_BOT_TOKEN or TELEGRAM_CHANNEL_ID not configured in .env; logged as preview.'
    );
    return { delivered: false, mode: 'preview' };
  }

  const token = process.env.TELEGRAM_BOT_TOKEN.trim();
  const chatId = process.env.TELEGRAM_CHANNEL_ID.trim();
  const payload = JSON.stringify({
    chat_id: chatId,
    text: messageText,
    disable_web_page_preview: true
  });

  return new Promise((resolve) => {
    const req = https.request(
      {
        hostname: 'api.telegram.org',
        path: `/bot${encodeURIComponent(token)}/sendMessage`,
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Content-Length': Buffer.byteLength(payload)
        },
        timeout: 8000
      },
      (resp) => {
        let raw = '';
        resp.on('data', (chunk) => {
          raw += chunk;
        });
        resp.on('end', () => {
          let ok = false;
          let errMsg = '';
          try {
            const parsed = JSON.parse(raw);
            ok = Boolean(parsed.ok);
            if (!ok) {
              errMsg = parsed.description || `Telegram HTTP ${resp.statusCode}`;
            }
          } catch {
            errMsg = `Invalid Telegram response (HTTP ${resp.statusCode})`;
          }

          db.prepare(
            'INSERT INTO telegram_logs (event_type, message_text, delivered, mode, error_message) VALUES (?, ?, ?, ?, ?)'
          ).run(eventType, messageText, ok ? 1 : 0, 'live', errMsg);
          resolve({ delivered: ok, mode: 'live', error: errMsg });
        });
      }
    );

    req.on('timeout', () => {
      req.destroy(new Error('Telegram API request timed out'));
    });

    req.on('error', (err) => {
      db.prepare(
        'INSERT INTO telegram_logs (event_type, message_text, delivered, mode, error_message) VALUES (?, ?, 0, ?, ?)'
      ).run(eventType, messageText, 'live', err.message || 'HTTPS request failed');
      resolve({ delivered: false, mode: 'live', error: err.message });
    });

    req.write(payload);
    req.end();
  });
}

// ============================================================================
// EXPLICIT STATIC ROUTES (Prevents exposing server.js, .env, or /database)
// ============================================================================
app.get('/', (_req, res) => res.sendFile(path.join(__dirname, 'index.html')));
app.get('/index.html', (_req, res) => res.sendFile(path.join(__dirname, 'index.html')));
app.get('/style.css', (_req, res) => res.sendFile(path.join(__dirname, 'style.css')));
app.get('/script.js', (_req, res) => res.sendFile(path.join(__dirname, 'script.js')));
app.get('/admin', (_req, res) => res.sendFile(path.join(__dirname, 'admin.html')));
app.get('/admin/', (_req, res) => res.sendFile(path.join(__dirname, 'admin.html')));
app.get('/admin.html', (_req, res) => res.sendFile(path.join(__dirname, 'admin.html')));
app.get('/admin.js', (_req, res) => res.sendFile(path.join(__dirname, 'admin.js')));

// ============================================================================
// PUBLIC MARKETPLACE API
// ============================================================================
app.get('/api/meta', rateLimit(200, 60_000), (_req, res) => {
  const stats = db
    .prepare(`
      SELECT
        COUNT(*) AS totalPlates,
        SUM(CASE WHEN status = 'available' THEN 1 ELSE 0 END) AS availablePlates,
        SUM(CASE WHEN status = 'sold' THEN 1 ELSE 0 END) AS soldPlates,
        SUM(CASE WHEN is_auction = 1 AND status = 'available' THEN 1 ELSE 0 END) AS activeAuctions,
        SUM(CASE WHEN is_premium = 1 AND status = 'available' THEN 1 ELSE 0 END) AS premiumPlates
      FROM plates
    `)
    .get();

  const ordersCount = db.prepare('SELECT COUNT(*) AS totalOrders FROM orders').get();

  res.json({
    regions: UZ_REGIONS,
    stats: {
      totalPlates: Number(stats.totalPlates || 0),
      availablePlates: Number(stats.availablePlates || 0),
      soldPlates: Number(stats.soldPlates || 0),
      activeAuctions: Number(stats.activeAuctions || 0),
      premiumPlates: Number(stats.premiumPlates || 0),
      totalOrders: Number(ordersCount.totalOrders || 0),
      regionsCount: UZ_REGIONS.length
    }
  });
});

app.get('/api/plates', rateLimit(250, 60_000), (req, res) => {
  const q = sanitizeString(req.query.q || '', 40).toUpperCase();
  const digits = sanitizeString(req.query.digits || '', 10).replace(/[^0-9]/g, '');
  const letters = sanitizeString(req.query.letters || '', 10).toUpperCase().replace(/[^A-Z]/g, '');
  const region = sanitizeString(req.query.region || '', 4);
  const pattern = sanitizeString(req.query.pattern || '', 24);
  const availableOnly = req.query.availableOnly === '1' || req.query.availableOnly === 'true';
  const minPrice = Number(req.query.minPrice || 0);
  const maxPrice = Number(req.query.maxPrice || 0);
  const sort = sanitizeString(req.query.sort || 'newest', 24);
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const limit = Math.min(48, Math.max(1, parseInt(req.query.limit, 10) || 12));
  const offset = (page - 1) * limit;

  const where = [];
  const params = [];

  if (q) {
    const compact = q.replace(/\s+/g, '');
    where.push("(REPLACE(full_plate, ' ', '') LIKE ? OR full_plate LIKE ? OR digits_only LIKE ? OR letters_only LIKE ?)");
    params.push(`%${compact}%`, `%${q}%`, `%${compact}%`, `%${compact}%`);
  }
  if (digits) {
    where.push('digits_only LIKE ?');
    params.push(`%${digits}%`);
  }
  if (letters) {
    where.push('letters_only LIKE ?');
    params.push(`%${letters}%`);
  }
  if (region && region !== 'all') {
    where.push('region_code = ?');
    params.push(region);
  }
  if (availableOnly) {
    where.push("status = 'available'");
  }
  if (Number.isFinite(minPrice) && minPrice > 0) {
    where.push('price >= ?');
    params.push(minPrice);
  }
  if (Number.isFinite(maxPrice) && maxPrice > 0) {
    where.push('price <= ?');
    params.push(maxPrice);
  }

  switch (pattern) {
    case 'popular':
      where.push('is_popular = 1');
      break;
    case 'premium':
      where.push('is_premium = 1');
      break;
    case 'offer':
      where.push('is_special_offer = 1');
      break;
    case 'auction':
      where.push('is_auction = 1');
      break;
    case 'repeated':
      where.push("(category = 'repeated' OR substr(digits_only,1,1)=substr(digits_only,2,1) AND substr(digits_only,2,1)=substr(digits_only,3,1))");
      break;
    case 'mirror':
      where.push("(category = 'mirror' OR substr(digits_only,1,1)=substr(digits_only,3,1))");
      break;
    case 'sequential':
      where.push("category = 'sequential'");
      break;
    case 'vip':
      where.push("category = 'vip'");
      break;
    default:
      break;
  }

  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';

  let orderSql = 'ORDER BY id DESC';
  if (sort === 'price_asc') orderSql = 'ORDER BY price ASC, id DESC';
  else if (sort === 'price_desc') orderSql = 'ORDER BY price DESC, id DESC';
  else if (sort === 'popular') orderSql = 'ORDER BY is_popular DESC, is_premium DESC, price DESC';
  else if (sort === 'newest') orderSql = 'ORDER BY created_at DESC, id DESC';

  const totalRow = db.prepare(`SELECT COUNT(*) AS cnt FROM plates ${whereSql}`).get(...params);
  const total = Number(totalRow?.cnt || 0);

  const items = db
    .prepare(`SELECT * FROM plates ${whereSql} ${orderSql} LIMIT ? OFFSET ?`)
    .all(...params, limit, offset);

  res.json({
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.max(1, Math.ceil(total / limit))
    }
  });
});

app.get('/api/plates/suggestions', rateLimit(250, 60_000), (req, res) => {
  const q = sanitizeString(req.query.q || '', 30).toUpperCase().replace(/\s+/g, '');
  if (!q) {
    return res.json({ suggestions: [] });
  }
  const rows = db
    .prepare(`
      SELECT id, region_code, plate_number, full_plate, price, status, category
      FROM plates
      WHERE REPLACE(full_plate, ' ', '') LIKE ? OR digits_only LIKE ? OR letters_only LIKE ?
      ORDER BY CASE WHEN status = 'available' THEN 0 ELSE 1 END, is_popular DESC, price DESC
      LIMIT 7
    `)
    .all(`%${q}%`, `%${q}%`, `%${q}%`);
  res.json({ suggestions: rows });
});

app.get('/api/plates/:id', rateLimit(200, 60_000), (req, res) => {
  const id = parseInt(req.params.id, 10);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: 'Invalid plate ID.' });
  }
  const plate = db.prepare('SELECT * FROM plates WHERE id = ?').get(id);
  if (!plate) {
    return res.status(404).json({ error: 'License plate not found.' });
  }
  res.json({ plate });
});

// Custom Number Request -> Telegram Notification #2
app.post('/api/requests', rateLimit(25, 60_000), async (req, res) => {
  const customerName = sanitizeString(req.body?.customer_name, 100);
  const customerPhone = sanitizeString(req.body?.customer_phone, 40);
  const regionCode = sanitizeString(req.body?.region_code || '01', 4);
  const desiredPlate = sanitizeString(req.body?.desired_plate, 30).toUpperCase();
  const budgetUzs = Math.max(0, parseInt(req.body?.budget_uzs, 10) || 0);
  const comment = sanitizeString(req.body?.comment || '', 400);

  if (customerName.length < 2 || customerPhone.length < 7 || desiredPlate.length < 3) {
    return res.status(400).json({ error: 'Please fill in your name, phone, and desired plate number.' });
  }

  const result = db
    .prepare(`
      INSERT INTO number_requests (customer_name, customer_phone, region_code, desired_plate, budget_uzs, comment)
      VALUES (?, ?, ?, ?, ?, ?)
    `)
    .run(customerName, customerPhone, regionCode, desiredPlate, budgetUzs, comment);

  const msg = [
    '🔎 NEW CUSTOM NUMBER REQUEST',
    '',
    `Request ID: #REQ-${result.lastInsertRowid}`,
    `Customer: ${customerName}`,
    `Phone: ${customerPhone}`,
    `Region: ${regionCode}`,
    `Desired Plate: ${desiredPlate}`,
    `Budget: ${budgetUzs > 0 ? formatUZS(budgetUzs) : 'Not specified'}`,
    comment ? `Comment: ${comment}` : null,
    '',
    'Customer submitted a number request via AVTO RAQAM.'
  ]
    .filter(Boolean)
    .join('\n');

  const tg = await sendTelegramNotification('number_request', msg);
  res.status(201).json({
    ok: true,
    requestId: Number(result.lastInsertRowid),
    telegramMode: tg.mode
  });
});

// Demonstration Order Submission -> Atomic SQLite Reservation + Telegram Notification #1
app.post('/api/orders', rateLimit(30, 60_000), async (req, res) => {
  const customerName = sanitizeString(req.body?.customer_name, 100);
  const customerPhone = sanitizeString(req.body?.customer_phone, 40);
  const customerEmail = sanitizeString(req.body?.customer_email || '', 120);
  const deliveryCity = sanitizeString(req.body?.delivery_city || 'Toshkent', 80);
  const notes = sanitizeString(req.body?.notes || '', 400);
  const rawIds = Array.isArray(req.body?.plate_ids) ? req.body.plate_ids : [];

  const uniquePlateIds = [...new Set(rawIds.map((x) => parseInt(x, 10)).filter((x) => Number.isInteger(x) && x > 0))];

  if (customerName.length < 2 || customerPhone.length < 7) {
    return res.status(400).json({ error: 'Please provide a valid customer name and phone number.' });
  }
  if (uniquePlateIds.length === 0 || uniquePlateIds.length > 20) {
    return res.status(400).json({ error: 'Cart must contain between 1 and 20 license plates.' });
  }

  const customerSession = getSessionFromReq(req, 'customer');
  const customerId = customerSession ? customerSession.user_id : null;

  let createdOrder = null;
  let orderItemsList = [];

  db.exec('BEGIN IMMEDIATE');
  try {
    const placeholders = uniquePlateIds.map(() => '?').join(',');
    const plates = db
      .prepare(`SELECT id, region_code, full_plate, price, status FROM plates WHERE id IN (${placeholders})`)
      .all(...uniquePlateIds);

    if (plates.length !== uniquePlateIds.length) {
      db.exec('ROLLBACK');
      return res.status(404).json({ error: 'One or more selected license plates no longer exist.' });
    }

    const unavailable = plates.filter((p) => p.status !== 'available');
    if (unavailable.length > 0) {
      db.exec('ROLLBACK');
      return res.status(409).json({
        error: `Plate ${unavailable.map((p) => p.full_plate).join(', ')} is no longer available.`,
        unavailableIds: unavailable.map((p) => p.id)
      });
    }

    // Server-side price validation (never trusts client amounts)
    const totalAmount = plates.reduce((sum, p) => sum + Number(p.price), 0);

    const maxIdRow = db.prepare('SELECT COALESCE(MAX(id), 0) AS maxId FROM orders').get();
    const nextNum = 1001 + Number(maxIdRow?.maxId || 0);
    const orderCode = `#AVT-${nextNum}`;

    const orderInsert = db
      .prepare(`
        INSERT INTO orders (
          order_code, customer_id, customer_name, customer_phone, customer_email,
          delivery_city, notes, total_amount, status, is_demo
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'pending', 0)
      `)
      .run(orderCode, customerId, customerName, customerPhone, customerEmail, deliveryCity, notes, totalAmount);

    const orderId = Number(orderInsert.lastInsertRowid);
    const insertItem = db.prepare(
      'INSERT INTO order_items (order_id, plate_id, full_plate, region_code, price) VALUES (?, ?, ?, ?, ?)'
    );
    const markPending = db.prepare("UPDATE plates SET status = 'pending' WHERE id = ?");

    for (const p of plates) {
      insertItem.run(orderId, p.id, p.full_plate, p.region_code, p.price);
      markPending.run(p.id);
    }

    db.exec('COMMIT');

    createdOrder = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
    orderItemsList = plates;
  } catch (err) {
    try {
      db.exec('ROLLBACK');
    } catch {
      // ignore rollback error
    }
    return res.status(500).json({ error: 'Failed to save order. Please try again.' });
  }

  const platesSummary = orderItemsList.map((p) => p.full_plate).join(', ');
  const tgMessage = [
    '🛒 NEW ORDER',
    '',
    `Order ID: ${createdOrder.order_code}`,
    `Customer: ${createdOrder.customer_name}`,
    `Phone: ${createdOrder.customer_phone}`,
    `License Plate: ${platesSummary}`,
    `Total: ${formatUZS(createdOrder.total_amount)}`,
    'Status: Pending (Demonstration)',
    '',
    'New order received!'
  ].join('\n');

  const tg = await sendTelegramNotification('new_order', tgMessage);

  res.status(201).json({
    ok: true,
    order: {
      ...createdOrder,
      items: orderItemsList
    },
    telegramMode: tg.mode
  });
});

// ============================================================================
// CUSTOMER ACCOUNT API
// ============================================================================
app.post('/api/auth/register', rateLimit(20, 60_000), (req, res) => {
  const fullName = sanitizeString(req.body?.full_name, 100);
  const phone = sanitizeString(req.body?.phone, 40);
  const email = sanitizeString(req.body?.email, 120).toLowerCase();
  const city = sanitizeString(req.body?.city || 'Toshkent', 60);
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (fullName.length < 2 || phone.length < 7 || !email.includes('@') || password.length < 6) {
    return res.status(400).json({ error: 'Please enter valid name, phone, email, and password (min 6 chars).' });
  }

  const existing = db.prepare('SELECT id FROM customers WHERE email = ?').get(email);
  if (existing) {
    return res.status(409).json({ error: 'An account with this email already exists.' });
  }

  const passwordHash = hashPassword(password);
  const result = db
    .prepare('INSERT INTO customers (full_name, phone, email, city, password_hash) VALUES (?, ?, ?, ?, ?)')
    .run(fullName, phone, email, city, passwordHash);

  const userId = Number(result.lastInsertRowid);
  const token = createSession('customer', userId, email);
  const user = db.prepare('SELECT id, full_name, phone, email, city, created_at FROM customers WHERE id = ?').get(userId);

  res.status(201).json({ token, user, favorites: [], orders: [] });
});

app.post('/api/auth/login', rateLimit(20, 60_000), (req, res) => {
  const email = sanitizeString(req.body?.email, 120).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }

  const row = db.prepare('SELECT * FROM customers WHERE email = ?').get(email);
  if (!row || !verifyPassword(password, row.password_hash)) {
    return res.status(401).json({ error: 'Invalid email or password.' });
  }

  const token = createSession('customer', row.id, row.email);
  const favRows = db.prepare('SELECT plate_id FROM favorites WHERE customer_id = ?').all(row.id);
  const orders = getCustomerOrders(row.id);

  res.json({
    token,
    user: {
      id: row.id,
      full_name: row.full_name,
      phone: row.phone,
      email: row.email,
      city: row.city,
      created_at: row.created_at
    },
    favorites: favRows.map((f) => f.plate_id),
    orders
  });
});

function getCustomerOrders(customerId) {
  const orders = db
    .prepare('SELECT * FROM orders WHERE customer_id = ? ORDER BY id DESC LIMIT 50')
    .all(customerId);
  const getItems = db.prepare('SELECT * FROM order_items WHERE order_id = ?');
  return orders.map((o) => ({
    ...o,
    items: getItems.all(o.id)
  }));
}

app.get('/api/auth/me', requireCustomer, (req, res) => {
  const favRows = db
    .prepare(`
      SELECT p.* FROM favorites f
      JOIN plates p ON p.id = f.plate_id
      WHERE f.customer_id = ?
      ORDER BY f.created_at DESC
    `)
    .all(req.customer.id);

  res.json({
    user: req.customer,
    favorites: favRows.map((p) => p.id),
    favoritePlates: favRows,
    orders: getCustomerOrders(req.customer.id)
  });
});

app.put('/api/auth/profile', requireCustomer, (req, res) => {
  const fullName = sanitizeString(req.body?.full_name, 100);
  const phone = sanitizeString(req.body?.phone, 40);
  const city = sanitizeString(req.body?.city, 60);

  if (fullName.length < 2 || phone.length < 7) {
    return res.status(400).json({ error: 'Valid full name and phone number are required.' });
  }

  db.prepare('UPDATE customers SET full_name = ?, phone = ?, city = ? WHERE id = ?').run(
    fullName,
    phone,
    city || 'Toshkent',
    req.customer.id
  );
  const updated = db
    .prepare('SELECT id, full_name, phone, email, city, created_at FROM customers WHERE id = ?')
    .get(req.customer.id);
  res.json({ user: updated });
});

app.post('/api/auth/logout', (req, res) => {
  const token = readBearerToken(req);
  if (token) {
    db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashToken(token));
  }
  res.json({ ok: true });
});

app.post('/api/favorites/toggle', requireCustomer, (req, res) => {
  const plateId = parseInt(req.body?.plate_id, 10);
  if (!Number.isInteger(plateId) || plateId <= 0) {
    return res.status(400).json({ error: 'Invalid plate ID.' });
  }
  const plate = db.prepare('SELECT id FROM plates WHERE id = ?').get(plateId);
  if (!plate) {
    return res.status(404).json({ error: 'Plate not found.' });
  }

  const exists = db
    .prepare('SELECT 1 FROM favorites WHERE customer_id = ? AND plate_id = ?')
    .get(req.customer.id, plateId);

  let favorited = false;
  if (exists) {
    db.prepare('DELETE FROM favorites WHERE customer_id = ? AND plate_id = ?').run(req.customer.id, plateId);
    favorited = false;
  } else {
    db.prepare('INSERT INTO favorites (customer_id, plate_id) VALUES (?, ?)').run(req.customer.id, plateId);
    favorited = true;
  }

  const favRows = db.prepare('SELECT plate_id FROM favorites WHERE customer_id = ?').all(req.customer.id);
  res.json({ favorited, favorites: favRows.map((f) => f.plate_id) });
});

// ============================================================================
// ADMIN AUTHENTICATION API (/admin)
// ============================================================================
app.get('/api/admin/auth/status', rateLimit(60, 60_000), (_req, res) => {
  const envPasscodeActive = isEnvAdminActive();
  const adminCount = Number(db.prepare('SELECT COUNT(*) AS cnt FROM admins').get()?.cnt || 0);
  const needsSetup = !envPasscodeActive && adminCount === 0;
  res.json({
    needsSetup,
    envPasscodeActive,
    expectedUsername: envPasscodeActive ? (process.env.ADMIN_USERNAME || 'admin') : null
  });
});

app.post('/api/admin/auth/setup', rateLimit(15, 60_000), (req, res) => {
  if (isEnvAdminActive()) {
    return res.status(409).json({ error: 'Admin passcode is managed via server environment variables.' });
  }

  const username = sanitizeString(req.body?.username, 50).toLowerCase();
  const fullName = sanitizeString(req.body?.full_name || 'AVTO RAQAM Admin', 80);
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (username.length < 3 || password.length < 6) {
    return res.status(400).json({ error: 'Username (min 3 chars) and password (min 6 chars) are required.' });
  }

  db.exec('BEGIN IMMEDIATE');
  try {
    const countRow = db.prepare('SELECT COUNT(*) AS cnt FROM admins').get();
    if (Number(countRow?.cnt || 0) > 0) {
      db.exec('ROLLBACK');
      return res.status(409).json({ error: 'Admin account has already been claimed.' });
    }
    const passwordHash = hashPassword(password);
    const ins = db
      .prepare('INSERT INTO admins (username, password_hash, full_name) VALUES (?, ?, ?)')
      .run(username, passwordHash, fullName);
    db.exec('COMMIT');

    const adminId = Number(ins.lastInsertRowid);
    const token = createSession('admin', adminId, username);
    return res.status(201).json({
      token,
      admin: { id: adminId, username, full_name: fullName }
    });
  } catch (err) {
    try {
      db.exec('ROLLBACK');
    } catch {
      // ignore
    }
    return res.status(500).json({ error: 'Failed to create admin account.' });
  }
});

app.post('/api/admin/auth/login', rateLimit(20, 60_000), (req, res) => {
  const username = sanitizeString(req.body?.username, 50).toLowerCase();
  const password = typeof req.body?.password === 'string' ? req.body.password : '';

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required.' });
  }

  if (isEnvAdminActive()) {
    const expectedUser = (process.env.ADMIN_USERNAME || 'admin').trim().toLowerCase();
    const expectedPass = process.env.ADMIN_PASSCODE.trim();
    if (!safeEqualText(username, expectedUser) || !safeEqualText(password, expectedPass)) {
      return res.status(401).json({ error: 'Invalid admin credentials.' });
    }
    const token = createSession('admin', 0, expectedUser);
    return res.json({
      token,
      admin: { id: 0, username: expectedUser, full_name: 'Environment Admin' }
    });
  }

  const admin = db.prepare('SELECT * FROM admins WHERE username = ?').get(username);
  if (!admin || !verifyPassword(password, admin.password_hash)) {
    return res.status(401).json({ error: 'Invalid username or password.' });
  }

  const token = createSession('admin', admin.id, admin.username);
  res.json({
    token,
    admin: { id: admin.id, username: admin.username, full_name: admin.full_name }
  });
});

app.get('/api/admin/auth/me', requireAdmin, (req, res) => {
  res.json({
    admin: {
      id: req.adminSession.user_id,
      username: req.adminSession.username
    }
  });
});

app.post('/api/admin/auth/logout', (req, res) => {
  const token = readBearerToken(req);
  if (token) {
    db.prepare('DELETE FROM sessions WHERE token_hash = ?').run(hashToken(token));
  }
  res.json({ ok: true });
});

// ============================================================================
// PROTECTED ADMIN MANAGEMENT API
// ============================================================================
function getCurrentMonthPrefix() {
  return new Date().toISOString().slice(0, 7); // YYYY-MM
}

function buildFinancialSummary(monthParam, yearParam, startDateParam, endDateParam) {
  const now = new Date();
  const year = /^\d{4}$/.test(String(yearParam || '')) ? String(yearParam) : String(now.getUTCFullYear());
  const month = /^(0[1-9]|1[0-2])$/.test(String(monthParam || ''))
    ? String(monthParam)
    : String(now.getUTCMonth() + 1).padStart(2, '0');
  const monthPrefix = `${year}-${month}`;

  let revSql = "SELECT COALESCE(SUM(total_amount), 0) AS revenue, COUNT(*) AS cnt, COALESCE(SUM(CASE WHEN is_demo = 1 THEN total_amount ELSE 0 END), 0) AS demoRev, COALESCE(SUM(CASE WHEN is_demo = 0 THEN total_amount ELSE 0 END), 0) AS liveRev FROM orders WHERE status = 'confirmed'";
  const revParams = [];

  let expSql = "SELECT COALESCE(SUM(amount), 0) AS expenses, COALESCE(SUM(CASE WHEN is_demo = 1 THEN amount ELSE 0 END), 0) AS demoExp, COALESCE(SUM(CASE WHEN is_demo = 0 THEN amount ELSE 0 END), 0) AS liveExp FROM expenses WHERE 1=1";
  const expParams = [];

  let canceledSql = "SELECT COUNT(*) AS cnt FROM orders WHERE status = 'canceled'";
  const canceledParams = [];

  let pendingSql = "SELECT COUNT(*) AS cnt FROM orders WHERE status = 'pending'";
  const pendingParams = [];

  if (startDateParam && endDateParam) {
    revSql += ' AND substr(created_at, 1, 10) BETWEEN ? AND ?';
    revParams.push(startDateParam, endDateParam);
    expSql += ' AND expense_date BETWEEN ? AND ?';
    expParams.push(startDateParam, endDateParam);
    canceledSql += ' AND substr(created_at, 1, 10) BETWEEN ? AND ?';
    canceledParams.push(startDateParam, endDateParam);
    pendingSql += ' AND substr(created_at, 1, 10) BETWEEN ? AND ?';
    pendingParams.push(startDateParam, endDateParam);
  } else {
    revSql += ' AND substr(created_at, 1, 7) = ?';
    revParams.push(monthPrefix);
    expSql += ' AND substr(expense_date, 1, 7) = ?';
    expParams.push(monthPrefix);
    canceledSql += ' AND substr(created_at, 1, 7) = ?';
    canceledParams.push(monthPrefix);
    pendingSql += ' AND substr(created_at, 1, 7) = ?';
    pendingParams.push(monthPrefix);
  }

  const revRow = db.prepare(revSql).get(...revParams);
  const expRow = db.prepare(expSql).get(...expParams);
  const canceledRow = db.prepare(canceledSql).get(...canceledParams);
  const pendingRow = db.prepare(pendingSql).get(...pendingParams);

  const confirmedRevenue = Number(revRow?.revenue || 0);
  const totalExpenses = Number(expRow?.expenses || 0);
  const netProfit = confirmedRevenue - totalExpenses;
  const completedOrders = Number(revRow?.cnt || 0);
  const canceledOrders = Number(canceledRow?.cnt || 0);
  const pendingOrders = Number(pendingRow?.cnt || 0);
  const averageOrderValue = completedOrders > 0 ? Math.round(confirmedRevenue / completedOrders) : 0;

  // Build 6-month historical comparison ending at selected year-month
  const monthlySeries = [];
  const baseDate = new Date(Date.UTC(Number(year), Number(month) - 1, 1));
  for (let i = 5; i >= 0; i--) {
    const d = new Date(Date.UTC(baseDate.getUTCFullYear(), baseDate.getUTCMonth() - i, 1));
    const ymKey = d.toISOString().slice(0, 7);
    const r = db
      .prepare("SELECT COALESCE(SUM(total_amount), 0) AS total FROM orders WHERE status = 'confirmed' AND substr(created_at, 1, 7) = ?")
      .get(ymKey);
    const e = db
      .prepare('SELECT COALESCE(SUM(amount), 0) AS total FROM expenses WHERE substr(expense_date, 1, 7) = ?')
      .get(ymKey);
    const rev = Number(r?.total || 0);
    const exp = Number(e?.total || 0);
    monthlySeries.push({
      month: ymKey,
      revenue: rev,
      expenses: exp,
      netProfit: rev - exp
    });
  }

  let expensesQuery = 'SELECT * FROM expenses';
  let expensesArgs = [];
  let txQuery = 'SELECT * FROM transactions';
  let txArgs = [];

  if (startDateParam && endDateParam) {
    expensesQuery += ' WHERE expense_date BETWEEN ? AND ?';
    expensesArgs.push(startDateParam, endDateParam);
    txQuery += ' WHERE tx_date BETWEEN ? AND ?';
    txArgs.push(startDateParam, endDateParam);
  } else {
    expensesQuery += ' WHERE substr(expense_date, 1, 7) = ?';
    expensesArgs.push(monthPrefix);
    txQuery += ' WHERE substr(tx_date, 1, 7) = ?';
    txArgs.push(monthPrefix);
  }

  const expensesList = db.prepare(`${expensesQuery} ORDER BY expense_date DESC, id DESC`).all(...expensesArgs);
  const transactionsList = db.prepare(`${txQuery} ORDER BY tx_date DESC, id DESC LIMIT 100`).all(...txArgs);

  return {
    period: { year, month, monthPrefix, startDate: startDateParam || null, endDate: endDateParam || null },
    metrics: {
      confirmedRevenue,
      totalExpenses,
      netProfit,
      completedOrders,
      canceledOrders,
      pendingOrders,
      averageOrderValue,
      demoRevenue: Number(revRow?.demoRev || 0),
      liveRevenue: Number(revRow?.liveRev || 0),
      demoExpenses: Number(expRow?.demoExp || 0),
      liveExpenses: Number(expRow?.liveExp || 0)
    },
    monthlySeries,
    expenses: expensesList,
    transactions: transactionsList
  };
}

app.get('/api/admin/overview', requireAdmin, (_req, res) => {
  const plateCounts = db
    .prepare(`
      SELECT
        COUNT(*) AS totalNumbers,
        SUM(CASE WHEN status = 'available' THEN 1 ELSE 0 END) AS availableNumbers,
        SUM(CASE WHEN status = 'sold' THEN 1 ELSE 0 END) AS soldNumbers,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) AS pendingNumbers
      FROM plates
    `)
    .get();

  const orderCounts = db
    .prepare(`
      SELECT
        COUNT(*) AS totalOrders,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) AS pendingOrders,
        SUM(CASE WHEN status = 'confirmed' THEN 1 ELSE 0 END) AS confirmedOrders,
        SUM(CASE WHEN status = 'canceled' THEN 1 ELSE 0 END) AS canceledOrders
      FROM orders
    `)
    .get();

  const ym = getCurrentMonthPrefix();
  const [year, month] = ym.split('-');
  const fin = buildFinancialSummary(month, year);

  const recentOrders = db
    .prepare('SELECT * FROM orders ORDER BY id DESC LIMIT 6')
    .all()
    .map((o) => ({
      ...o,
      items: db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(o.id)
    }));

  const recentRequests = db.prepare('SELECT * FROM number_requests ORDER BY id DESC LIMIT 5').all();

  res.json({
    overview: {
      totalNumbers: Number(plateCounts.totalNumbers || 0),
      availableNumbers: Number(plateCounts.availableNumbers || 0),
      soldNumbers: Number(plateCounts.soldNumbers || 0),
      pendingNumbers: Number(plateCounts.pendingNumbers || 0),
      activeOrders: Number(orderCounts.pendingOrders || 0) + Number(orderCounts.confirmedOrders || 0),
      pendingOrders: Number(orderCounts.pendingOrders || 0),
      confirmedOrders: Number(orderCounts.confirmedOrders || 0),
      canceledOrders: Number(orderCounts.canceledOrders || 0),
      monthlyRevenue: fin.metrics.confirmedRevenue,
      monthlyExpenses: fin.metrics.totalExpenses,
      monthlyNetIncome: fin.metrics.netProfit
    },
    recentOrders,
    recentRequests,
    telegramConfigured: isTelegramConfigured()
  });
});

app.get('/api/admin/plates', requireAdmin, (req, res) => {
  const q = sanitizeString(req.query.q || '', 40).toUpperCase();
  const region = sanitizeString(req.query.region || '', 4);
  const status = sanitizeString(req.query.status || '', 16);

  const where = [];
  const params = [];

  if (q) {
    const compact = q.replace(/\s+/g, '');
    where.push("(REPLACE(full_plate, ' ', '') LIKE ? OR full_plate LIKE ?)");
    params.push(`%${compact}%`, `%${q}%`);
  }
  if (region && region !== 'all') {
    where.push('region_code = ?');
    params.push(region);
  }
  if (status && status !== 'all') {
    where.push('status = ?');
    params.push(status);
  }

  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const items = db.prepare(`SELECT * FROM plates ${whereSql} ORDER BY id DESC`).all(...params);
  res.json({ items });
});

app.post('/api/admin/plates', requireAdmin, async (req, res) => {
  const regionCode = sanitizeString(req.body?.region_code, 4);
  const plateNumber = sanitizeString(req.body?.plate_number, 20).toUpperCase().replace(/\s+/g, ' ');
  const price = parseInt(req.body?.price, 10);
  const originalPrice = req.body?.original_price ? parseInt(req.body.original_price, 10) : null;
  const category = sanitizeString(req.body?.category || 'standard', 24);
  const status = ['available', 'pending', 'sold'].includes(req.body?.status) ? req.body.status : 'available';
  const isPremium = req.body?.is_premium ? 1 : 0;
  const isPopular = req.body?.is_popular ? 1 : 0;
  const isSpecialOffer = req.body?.is_special_offer ? 1 : 0;
  const isAuction = req.body?.is_auction ? 1 : 0;
  const rawImg = sanitizeString(req.body?.image_url || '', 500);
  const imageUrl = isValidHttpUrl(rawImg) ? rawImg : DEFAULT_FALLBACK_IMAGE;
  const descUz = sanitizeString(req.body?.description_uz || '', 300);
  const descRu = sanitizeString(req.body?.description_ru || descUz, 300);
  const descEn = sanitizeString(req.body?.description_en || descUz, 300);

  if (!UZ_REGIONS.some((r) => r.code === regionCode)) {
    return res.status(400).json({ error: 'Invalid Uzbekistan region code.' });
  }
  if (plateNumber.length < 4 || !Number.isInteger(price) || price <= 0) {
    return res.status(400).json({ error: 'Valid plate number and positive UZS price are required.' });
  }

  const digitsOnly = plateNumber.replace(/[^0-9]/g, '');
  const lettersOnly = plateNumber.replace(/[^A-Z]/g, '');
  if (digitsOnly.length < 3 || lettersOnly.length < 2) {
    return res.status(400).json({ error: 'Plate must contain valid digits and letters (e.g. A 777 AA or 777 AAA).' });
  }

  const fullPlate = `${regionCode} ${plateNumber}`;
  const duplicate = db.prepare('SELECT id FROM plates WHERE full_plate = ?').get(fullPlate);
  if (duplicate) {
    return res.status(409).json({ error: `License plate ${fullPlate} already exists.` });
  }

  const auctionEndAt = isAuction ? new Date(Date.now() + 48 * 3600 * 1000).toISOString() : null;
  const result = db
    .prepare(`
      INSERT INTO plates (
        region_code, plate_number, full_plate, digits_only, letters_only,
        price, original_price, category, is_popular, is_premium,
        is_special_offer, is_auction, auction_end_at, status, image_url,
        description_uz, description_ru, description_en
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `)
    .run(
      regionCode,
      plateNumber,
      fullPlate,
      digitsOnly,
      lettersOnly,
      price,
      originalPrice && originalPrice > price ? originalPrice : null,
      category,
      isPopular,
      isPremium,
      isSpecialOffer,
      isAuction,
      auctionEndAt,
      status,
      imageUrl,
      descUz || `${fullPlate} rasmiy avtoraqam.`,
      descRu || `Автомобильный номер ${fullPlate}.`,
      descEn || `Vehicle license plate ${fullPlate}.`
    );

  const created = db.prepare('SELECT * FROM plates WHERE id = ?').get(Number(result.lastInsertRowid));

  // Telegram Notification #3: New number added
  const tgMsg = [
    '🆕 NEW LICENSE PLATE ADDED',
    '',
    `License Plate: ${created.full_plate}`,
    `Region: ${created.region_code}`,
    `Price: ${formatUZS(created.price)}`,
    `Premium: ${created.is_premium ? 'Yes' : 'No'}`,
    `Status: ${created.status}`,
    '',
    'Published to AVTO RAQAM catalog.'
  ].join('\n');
  await sendTelegramNotification('plate_added', tgMsg);

  res.status(201).json({ plate: created });
});

app.put('/api/admin/plates/:id', requireAdmin, (req, res) => {
  const id = parseInt(req.params.id, 10);
  const existing = db.prepare('SELECT * FROM plates WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'License plate not found.' });
  }

  const regionCode = sanitizeString(req.body?.region_code || existing.region_code, 4);
  const plateNumber = sanitizeString(req.body?.plate_number || existing.plate_number, 20)
    .toUpperCase()
    .replace(/\s+/g, ' ');
  const price = req.body?.price !== undefined ? parseInt(req.body.price, 10) : existing.price;
  const category = sanitizeString(req.body?.category || existing.category, 24);
  const status = ['available', 'pending', 'sold'].includes(req.body?.status) ? req.body.status : existing.status;
  const isPremium = req.body?.is_premium !== undefined ? (req.body.is_premium ? 1 : 0) : existing.is_premium;
  const isPopular = req.body?.is_popular !== undefined ? (req.body.is_popular ? 1 : 0) : existing.is_popular;
  const isSpecialOffer = req.body?.is_special_offer !== undefined ? (req.body.is_special_offer ? 1 : 0) : existing.is_special_offer;
  const isAuction = req.body?.is_auction !== undefined ? (req.body.is_auction ? 1 : 0) : existing.is_auction;
  const rawImg = sanitizeString(req.body?.image_url || existing.image_url, 500);
  const imageUrl = isValidHttpUrl(rawImg) ? rawImg : existing.image_url;
  const descUz = sanitizeString(req.body?.description_uz ?? existing.description_uz, 300);

  if (!UZ_REGIONS.some((r) => r.code === regionCode) || !Number.isInteger(price) || price <= 0) {
    return res.status(400).json({ error: 'Invalid region or price.' });
  }

  const digitsOnly = plateNumber.replace(/[^0-9]/g, '');
  const lettersOnly = plateNumber.replace(/[^A-Z]/g, '');
  const fullPlate = `${regionCode} ${plateNumber}`;

  const dup = db.prepare('SELECT id FROM plates WHERE full_plate = ? AND id != ?').get(fullPlate, id);
  if (dup) {
    return res.status(409).json({ error: `Another plate with number ${fullPlate} already exists.` });
  }

  db.prepare(`
    UPDATE plates SET
      region_code = ?, plate_number = ?, full_plate = ?, digits_only = ?, letters_only = ?,
      price = ?, category = ?, status = ?, is_premium = ?, is_popular = ?,
      is_special_offer = ?, is_auction = ?, image_url = ?, description_uz = ?
    WHERE id = ?
  `).run(
    regionCode,
    plateNumber,
    fullPlate,
    digitsOnly,
    lettersOnly,
    price,
    category,
    status,
    isPremium,
    isPopular,
    isSpecialOffer,
    isAuction,
    imageUrl,
    descUz,
    id
  );

  const updated = db.prepare('SELECT * FROM plates WHERE id = ?').get(id);
  res.json({ plate: updated });
});

app.delete('/api/admin/plates/:id', requireAdmin, (req, res) => {
  const id = parseInt(req.params.id, 10);
  const existing = db.prepare('SELECT * FROM plates WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'License plate not found.' });
  }
  db.prepare('DELETE FROM plates WHERE id = ?').run(id);
  res.json({ ok: true, deletedId: id });
});

// Orders Management
app.get('/api/admin/orders', requireAdmin, (req, res) => {
  const status = sanitizeString(req.query.status || '', 20);
  const q = sanitizeString(req.query.q || '', 60);

  const where = [];
  const params = [];
  if (status && status !== 'all') {
    where.push('status = ?');
    params.push(status);
  }
  if (q) {
    where.push('(order_code LIKE ? OR customer_name LIKE ? OR customer_phone LIKE ?)');
    params.push(`%${q}%`, `%${q}%`, `%${q}%`);
  }

  const whereSql = where.length ? `WHERE ${where.join(' AND ')}` : '';
  const orders = db.prepare(`SELECT * FROM orders ${whereSql} ORDER BY id DESC`).all(...params);
  const getItems = db.prepare('SELECT * FROM order_items WHERE order_id = ?');

  res.json({
    orders: orders.map((o) => ({
      ...o,
      items: getItems.all(o.id)
    }))
  });
});

app.patch('/api/admin/orders/:id/status', requireAdmin, async (req, res) => {
  const orderId = parseInt(req.params.id, 10);
  const nextStatus = sanitizeString(req.body?.status || '', 20);
  if (!['pending', 'confirmed', 'canceled'].includes(nextStatus)) {
    return res.status(400).json({ error: 'Invalid order status.' });
  }

  const order = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
  if (!order) {
    return res.status(404).json({ error: 'Order not found.' });
  }

  const items = db.prepare('SELECT * FROM order_items WHERE order_id = ?').all(orderId);
  const nowTs = new Date().toISOString().slice(0, 19).replace('T', ' ');
  const todayDate = new Date().toISOString().slice(0, 10);

  db.exec('BEGIN IMMEDIATE');
  try {
    db.prepare('UPDATE orders SET status = ?, updated_at = ? WHERE id = ?').run(nextStatus, nowTs, orderId);

    if (nextStatus === 'confirmed') {
      for (const item of items) {
        if (item.plate_id) {
          db.prepare("UPDATE plates SET status = 'sold' WHERE id = ?").run(item.plate_id);
        }
      }
      const existingIncome = db
        .prepare("SELECT id FROM transactions WHERE tx_type = 'income' AND ref_code = ?")
        .get(order.order_code);
      if (!existingIncome) {
        const plateText = items.map((i) => i.full_plate).join(', ');
        db.prepare(
          'INSERT INTO transactions (tx_type, ref_code, title, amount, tx_date, is_demo) VALUES (?, ?, ?, ?, ?, ?)'
        ).run('income', order.order_code, `Confirmed sale: ${plateText}`, order.total_amount, todayDate, order.is_demo);
      }
    } else if (nextStatus === 'canceled') {
      for (const item of items) {
        if (item.plate_id) {
          db.prepare("UPDATE plates SET status = 'available' WHERE id = ?").run(item.plate_id);
        }
      }
      db.prepare("DELETE FROM transactions WHERE tx_type = 'income' AND ref_code = ?").run(order.order_code);
    } else if (nextStatus === 'pending') {
      for (const item of items) {
        if (item.plate_id) {
          db.prepare("UPDATE plates SET status = 'pending' WHERE id = ?").run(item.plate_id);
        }
      }
      db.prepare("DELETE FROM transactions WHERE tx_type = 'income' AND ref_code = ?").run(order.order_code);
    }

    db.exec('COMMIT');
  } catch (err) {
    try {
      db.exec('ROLLBACK');
    } catch {
      // ignore
    }
    return res.status(500).json({ error: 'Failed to update order status.' });
  }

  const plateSummary = items.map((i) => i.full_plate).join(', ');
  if (nextStatus === 'confirmed' && order.status !== 'confirmed') {
    await sendTelegramNotification(
      'order_confirmed',
      [
        '✅ ORDER CONFIRMED',
        '',
        `Order ID: ${order.order_code}`,
        `Customer: ${order.customer_name}`,
        `Phone: ${order.customer_phone}`,
        `License Plate: ${plateSummary}`,
        `Total: ${formatUZS(order.total_amount)}`,
        'Status: Confirmed (Revenue Recorded)'
      ].join('\n')
    );
  } else if (nextStatus === 'canceled' && order.status !== 'canceled') {
    await sendTelegramNotification(
      'order_canceled',
      [
        '❌ ORDER CANCELED',
        '',
        `Order ID: ${order.order_code}`,
        `Customer: ${order.customer_name}`,
        `License Plate: ${plateSummary}`,
        'Status: Canceled (Plate Restored to Available)'
      ].join('\n')
    );
  }

  const updated = db.prepare('SELECT * FROM orders WHERE id = ?').get(orderId);
  res.json({ order: { ...updated, items } });
});

// Financial Management
app.get('/api/admin/financials', requireAdmin, (req, res) => {
  const month = sanitizeString(req.query.month || '', 4);
  const year = sanitizeString(req.query.year || '', 6);
  const startDate = sanitizeString(req.query.startDate || '', 12);
  const endDate = sanitizeString(req.query.endDate || '', 12);
  const data = buildFinancialSummary(month, year, startDate, endDate);
  res.json(data);
});

app.post('/api/admin/expenses', requireAdmin, (req, res) => {
  const title = sanitizeString(req.body?.title, 120);
  const amount = parseInt(req.body?.amount, 10);
  const category = sanitizeString(req.body?.category || 'operations', 40);
  const expenseDate = sanitizeString(req.body?.expense_date || new Date().toISOString().slice(0, 10), 12);
  const description = sanitizeString(req.body?.description || '', 300);

  if (title.length < 2 || !Number.isInteger(amount) || amount <= 0 || !/^\d{4}-\d{2}-\d{2}$/.test(expenseDate)) {
    return res.status(400).json({ error: 'Valid title, positive UZS amount, and YYYY-MM-DD date are required.' });
  }

  const resInsert = db
    .prepare('INSERT INTO expenses (title, amount, category, expense_date, description, is_demo) VALUES (?, ?, ?, ?, ?, 0)')
    .run(title, amount, category, expenseDate, description);
  const expenseId = Number(resInsert.lastInsertRowid);

  db.prepare('INSERT INTO transactions (tx_type, ref_code, title, amount, tx_date, is_demo) VALUES (?, ?, ?, ?, ?, 0)').run(
    'expense',
    `EXP-${expenseId}`,
    title,
    amount,
    expenseDate
  );

  const created = db.prepare('SELECT * FROM expenses WHERE id = ?').get(expenseId);
  res.status(201).json({ expense: created });
});

app.delete('/api/admin/expenses/:id', requireAdmin, (req, res) => {
  const id = parseInt(req.params.id, 10);
  const existing = db.prepare('SELECT * FROM expenses WHERE id = ?').get(id);
  if (!existing) {
    return res.status(404).json({ error: 'Expense not found.' });
  }
  db.prepare('DELETE FROM expenses WHERE id = ?').run(id);
  db.prepare("DELETE FROM transactions WHERE tx_type = 'expense' AND ref_code = ?").run(`EXP-${id}`);
  res.json({ ok: true });
});

// Telegram Logs & Admin Summary Dispatch
app.get('/api/admin/telegram/logs', requireAdmin, (_req, res) => {
  const logs = db.prepare('SELECT * FROM telegram_logs ORDER BY id DESC LIMIT 40').all();
  res.json({
    configured: isTelegramConfigured(),
    logs
  });
});

app.post('/api/admin/telegram/summary', requireAdmin, async (_req, res) => {
  const ym = getCurrentMonthPrefix();
  const [year, month] = ym.split('-');
  const fin = buildFinancialSummary(month, year);
  const plateCounts = db
    .prepare(`
      SELECT
        COUNT(*) AS total,
        SUM(CASE WHEN status = 'available' THEN 1 ELSE 0 END) AS available,
        SUM(CASE WHEN status = 'sold' THEN 1 ELSE 0 END) AS sold
      FROM plates
    `)
    .get();

  const summaryMsg = [
    '📊 AVTO RAQAM ADMIN SUMMARY',
    `Period: ${fin.period.monthPrefix}`,
    '',
    `Total Plates: ${plateCounts.total}`,
    `Available: ${plateCounts.available} | Sold: ${plateCounts.sold}`,
    `Pending Orders: ${fin.metrics.pendingOrders}`,
    `Confirmed Orders: ${fin.metrics.completedOrders}`,
    `Confirmed Revenue: ${formatUZS(fin.metrics.confirmedRevenue)}`,
    `Recorded Expenses: ${formatUZS(fin.metrics.totalExpenses)}`,
    `Net Profit: ${formatUZS(fin.metrics.netProfit)}`
  ].join('\n');

  const tg = await sendTelegramNotification('admin_summary', summaryMsg);
  res.json({ ok: true, ...tg, preview: summaryMsg });
});

if (!IS_SERVERLESS) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`AVTO RAQAM server running on http://0.0.0.0:${PORT}`);
  });
}

export { app };
export default app;
