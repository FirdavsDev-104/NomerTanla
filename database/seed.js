import crypto from 'node:crypto';

export const UZ_REGIONS = [
  { code: '01', uz: 'Toshkent shahri', ru: 'г. Ташкент', en: 'Tashkent City' },
  { code: '10', uz: 'Toshkent viloyati', ru: 'Ташкентская область', en: 'Tashkent Region' },
  { code: '20', uz: 'Sirdaryo viloyati', ru: 'Сырдарьинская область', en: 'Syrdarya Region' },
  { code: '25', uz: 'Jizzax viloyati', ru: 'Джизакская область', en: 'Jizzakh Region' },
  { code: '30', uz: 'Samarqand viloyati', ru: 'Самаркандская область', en: 'Samarkand Region' },
  { code: '40', uz: "Farg'ona viloyati", ru: 'Ферганская область', en: 'Fergana Region' },
  { code: '50', uz: 'Andijon viloyati', ru: 'Андижанская область', en: 'Andijan Region' },
  { code: '60', uz: 'Namangan viloyati', ru: 'Наманганская область', en: 'Namangan Region' },
  { code: '70', uz: 'Qashqadaryo viloyati', ru: 'Кашкадарьинская область', en: 'Kashkadarya Region' },
  { code: '75', uz: 'Surxondaryo viloyati', ru: 'Сурхандарьинская область', en: 'Surkhandarya Region' },
  { code: '80', uz: 'Buxoro viloyati', ru: 'Бухарская область', en: 'Bukhara Region' },
  { code: '85', uz: 'Navoiy viloyati', ru: 'Навоийская область', en: 'Navoi Region' },
  { code: '90', uz: 'Xorazm viloyati', ru: 'Хорезмская область', en: 'Khorezm Region' },
  { code: '95', uz: "Qoraqalpog'iston Resp.", ru: 'Респ. Каракалпакстан', en: 'Karakalpakstan' }
];

const SHOWROOM_PHOTOS = [
  'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1544829099-b9a0c07fad1a?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1563720223185-11003d516935?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1000&q=80',
  'https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1000&q=80',
  'https://images.pexels.com/photos/3802510/pexels-photo-3802510.jpeg?auto=compress&cs=tinysrgb&w=1000',
  'https://images.pexels.com/photos/120049/pexels-photo-120049.jpeg?auto=compress&cs=tinysrgb&w=1000'
];

export function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password, storedHash) {
  if (!storedHash || !storedHash.includes(':')) return false;
  const [salt, key] = storedHash.split(':');
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(key, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

function buildPlateCatalog() {
  const curated = [
    ['01', 'Z 777 ZZ', 225000000, null, 'vip', 1, 1, 0, 1, 'available'],
    ['01', 'A 001 AA', 245000000, null, 'vip', 1, 1, 0, 1, 'available'],
    ['01', '777 AAA', 195000000, null, 'vip', 1, 1, 0, 1, 'available'],
    ['01', '001 VIP', 180000000, null, 'vip', 1, 1, 0, 0, 'available'],
    ['01', 'X 888 XX', 165000000, 185000000, 'repeated', 1, 1, 1, 0, 'available'],
    ['01', 'M 555 MM', 142000000, null, 'repeated', 1, 1, 0, 1, 'available'],
    ['01', '700 UZB', 128000000, null, 'vip', 1, 1, 0, 0, 'available'],
    ['01', '007 JBJ', 96000000, 110000000, 'vip', 1, 1, 1, 0, 'available'],
    ['01', 'K 101 KK', 74000000, null, 'mirror', 1, 1, 0, 0, 'available'],
    ['01', 'S 123 SS', 68000000, null, 'sequential', 1, 1, 0, 1, 'available'],
    ['01', 'B 999 BB', 155000000, null, 'repeated', 1, 1, 0, 0, 'available'],
    ['01', 'D 333 DD', 115000000, 130000000, 'repeated', 0, 1, 1, 0, 'available'],
    ['01', 'E 202 EE', 58000000, null, 'mirror', 1, 0, 0, 0, 'available'],
    ['01', '777 OOO', 210000000, null, 'vip', 1, 1, 0, 1, 'available'],
    ['01', '100 AAA', 88000000, null, 'vip', 0, 1, 0, 0, 'available'],
    ['01', 'N 444 NN', 79000000, 92000000, 'repeated', 0, 1, 1, 0, 'available'],
    ['01', 'R 707 RR', 84000000, null, 'mirror', 1, 1, 0, 0, 'available'],
    ['01', 'T 010 TT', 76000000, null, 'mirror', 0, 1, 0, 1, 'available'],
    ['01', 'U 234 UU', 39000000, null, 'sequential', 0, 0, 0, 0, 'available'],
    ['01', 'V 717 VV', 52000000, 61000000, 'mirror', 1, 0, 1, 0, 'available'],
    ['10', 'A 777 AA', 135000000, null, 'repeated', 1, 1, 0, 1, 'available'],
    ['10', '001 AAA', 112000000, null, 'vip', 1, 1, 0, 0, 'available'],
    ['10', 'B 555 BB', 78000000, 89000000, 'repeated', 0, 1, 1, 0, 'available'],
    ['10', 'M 101 MM', 44000000, null, 'mirror', 1, 0, 0, 0, 'available'],
    ['10', 'S 888 SS', 94000000, null, 'repeated', 1, 1, 0, 1, 'available'],
    ['10', 'K 321 KK', 36000000, null, 'sequential', 0, 0, 0, 0, 'available'],
    ['10', '500 OOO', 82000000, 95000000, 'vip', 0, 1, 1, 0, 'available'],
    ['10', 'D 707 DD', 51000000, null, 'mirror', 0, 0, 0, 0, 'available'],
    ['30', 'S 777 SS', 126000000, null, 'repeated', 1, 1, 0, 1, 'available'],
    ['30', '001 SAM', 98000000, null, 'vip', 1, 1, 0, 0, 'available'],
    ['30', 'A 888 AA', 86000000, 99000000, 'repeated', 1, 1, 1, 0, 'available'],
    ['30', 'M 303 MM', 42000000, null, 'mirror', 0, 0, 0, 0, 'available'],
    ['30', '777 MMM', 118000000, null, 'vip', 1, 1, 0, 1, 'available'],
    ['30', 'K 456 KK', 29000000, null, 'sequential', 0, 0, 0, 0, 'available'],
    ['30', 'B 111 BB', 67000000, 75000000, 'repeated', 0, 1, 1, 0, 'available'],
    ['40', 'F 777 FF', 119000000, null, 'repeated', 1, 1, 0, 1, 'available'],
    ['40', '001 FFF', 92000000, null, 'vip', 1, 1, 0, 0, 'available'],
    ['40', 'A 505 AA', 38000000, 45000000, 'mirror', 0, 0, 1, 0, 'available'],
    ['40', 'M 999 MM', 89000000, null, 'repeated', 1, 1, 0, 0, 'available'],
    ['40', 'S 123 SA', 24000000, null, 'sequential', 0, 0, 0, 0, 'available'],
    ['50', 'A 777 AN', 105000000, null, 'repeated', 1, 1, 0, 1, 'available'],
    ['50', '001 AAA', 88000000, null, 'vip', 0, 1, 0, 0, 'available'],
    ['50', 'B 404 BB', 33000000, 39000000, 'mirror', 0, 0, 1, 0, 'available'],
    ['50', 'K 666 KK', 64000000, null, 'repeated', 0, 1, 0, 0, 'available'],
    ['60', 'N 777 NN', 97000000, null, 'repeated', 1, 1, 0, 1, 'available'],
    ['60', '007 NAM', 71000000, 82000000, 'vip', 1, 1, 1, 0, 'available'],
    ['60', 'M 222 MM', 54000000, null, 'repeated', 0, 0, 0, 0, 'available'],
    ['60', 'A 808 AA', 41000000, null, 'mirror', 0, 0, 0, 0, 'available'],
    ['70', 'Q 777 QQ', 89000000, null, 'repeated', 1, 1, 0, 0, 'available'],
    ['70', '001 QAR', 69000000, null, 'vip', 0, 1, 0, 1, 'available'],
    ['70', 'B 515 BB', 31000000, 37000000, 'mirror', 0, 0, 1, 0, 'available'],
    ['75', 'S 777 SR', 84000000, null, 'repeated', 0, 1, 0, 0, 'available'],
    ['75', '001 SUR', 62000000, null, 'vip', 0, 1, 0, 0, 'available'],
    ['75', 'A 909 AA', 35000000, null, 'mirror', 0, 0, 0, 0, 'available'],
    ['80', 'B 777 BB', 108000000, null, 'repeated', 1, 1, 0, 1, 'available'],
    ['80', '001 BUX', 86000000, null, 'vip', 1, 1, 0, 0, 'available'],
    ['80', 'M 123 MM', 28000000, 34000000, 'sequential', 0, 0, 1, 0, 'available'],
    ['80', 'K 818 KK', 36000000, null, 'mirror', 0, 0, 0, 0, 'available'],
    ['85', 'N 777 NV', 77000000, null, 'repeated', 0, 1, 0, 0, 'available'],
    ['85', '001 NAV', 61000000, null, 'vip', 0, 1, 0, 0, 'available'],
    ['90', 'X 777 XX', 104000000, null, 'repeated', 1, 1, 0, 1, 'available'],
    ['90', '001 XOR', 79000000, 88000000, 'vip', 0, 1, 1, 0, 'available'],
    ['90', 'A 616 AA', 32000000, null, 'mirror', 0, 0, 0, 0, 'available'],
    ['95', 'Q 777 QR', 82000000, null, 'repeated', 0, 1, 0, 0, 'available'],
    ['95', '001 NUK', 66000000, null, 'vip', 0, 1, 0, 0, 'available'],
    ['20', 'S 777 SY', 72000000, null, 'repeated', 0, 1, 0, 0, 'available'],
    ['20', '001 SYR', 55000000, 64000000, 'vip', 0, 0, 1, 0, 'available'],
    ['25', 'J 777 JJ', 76000000, null, 'repeated', 0, 1, 0, 0, 'available'],
    ['25', '001 JIZ', 58000000, null, 'vip', 0, 1, 0, 0, 'available']
  ];

  // Expand algorithmically to 108 unique, realistic Uzbekistan license plates across all regions
  const extraSpecs = [
    ['01', 'C 111 CC', 95000000, 'repeated', 1, 1, 0, 0],
    ['01', 'F 222 FF', 72000000, 'repeated', 0, 1, 0, 0],
    ['01', 'G 666 GG', 81000000, 'repeated', 0, 1, 0, 0],
    ['01', 'H 007 HH', 91000000, 'vip', 1, 1, 0, 1],
    ['01', 'L 500 LL', 56000000, 'standard', 0, 0, 0, 0],
    ['01', 'P 300 PP', 48000000, 'standard', 0, 0, 0, 0],
    ['01', 'Q 900 QQ', 59000000, 'standard', 0, 0, 1, 0],
    ['01', 'W 070 WW', 64000000, 'mirror', 0, 1, 0, 0],
    ['01', 'Y 800 YY', 53000000, 'standard', 0, 0, 0, 0],
    ['01', 'A 345 AA', 27000000, 'sequential', 0, 0, 0, 0],
    ['01', 'B 456 BB', 28500000, 'sequential', 0, 0, 1, 0],
    ['01', 'M 567 MM', 31000000, 'sequential', 0, 0, 0, 0],
    ['01', 'S 678 SS', 34000000, 'sequential', 0, 0, 0, 0],
    ['01', 'K 789 KK', 37000000, 'sequential', 0, 0, 0, 0],
    ['01', '111 BBB', 88000000, 'repeated', 1, 1, 0, 0],
    ['01', '555 MMM', 114000000, 'repeated', 1, 1, 0, 1],
    ['01', '888 SSS', 132000000, 'repeated', 1, 1, 0, 0],
    ['01', '999 KKK', 124000000, 'repeated', 0, 1, 1, 0],
    ['01', '200 VIP', 76000000, 'vip', 0, 1, 0, 0],
    ['01', '303 UZB', 49000000, 'mirror', 0, 0, 0, 0],
    ['10', 'C 333 CC', 59000000, 'repeated', 0, 1, 0, 0],
    ['10', 'E 909 EE', 34000000, 'mirror', 0, 0, 0, 0],
    ['10', 'T 444 TT', 56000000, 'repeated', 0, 0, 1, 0],
    ['10', '700 AAA', 68000000, 'vip', 0, 1, 0, 0],
    ['20', 'A 202 AA', 22000000, 'mirror', 0, 0, 0, 0],
    ['20', 'B 555 BS', 41000000, 'repeated', 0, 0, 0, 0],
    ['25', 'K 123 JK', 19500000, 'sequential', 0, 0, 0, 0],
    ['25', 'M 505 JM', 26000000, 'mirror', 0, 0, 1, 0],
    ['30', 'D 070 DD', 47000000, 'mirror', 0, 0, 0, 0],
    ['30', 'R 666 RR', 62000000, 'repeated', 0, 1, 0, 0],
    ['30', '100 SAM', 54000000, 'vip', 0, 1, 0, 0],
    ['40', 'B 212 BB', 27500000, 'mirror', 0, 0, 0, 0],
    ['40', 'K 888 FK', 73000000, 'repeated', 0, 1, 0, 0],
    ['40', '707 FFF', 46000000, 'mirror', 0, 0, 1, 0],
    ['50', 'S 303 AS', 25500000, 'mirror', 0, 0, 0, 0],
    ['50', 'M 700 AM', 38500000, 'standard', 0, 0, 0, 0],
    ['60', 'B 444 NB', 49000000, 'repeated', 0, 0, 0, 0],
    ['60', 'K 101 NK', 29500000, 'mirror', 0, 0, 0, 0],
    ['70', 'A 888 QA', 69000000, 'repeated', 0, 1, 0, 0],
    ['75', 'M 222 SM', 42000000, 'repeated', 0, 0, 1, 0],
    ['80', 'S 090 BS', 33000000, 'mirror', 0, 0, 0, 0],
    ['80', '777 BUX', 91000000, 'vip', 1, 1, 0, 0],
    ['85', 'A 404 NA', 23500000, 'mirror', 0, 0, 0, 0],
    ['90', 'B 555 XB', 53000000, 'repeated', 0, 1, 0, 0],
    ['95', 'K 121 QK', 24000000, 'mirror', 0, 0, 0, 0]
  ];

  // Plus 4 realistic sold/pending showcase items for marketplace realism & initial demo financials
  const soldItems = [
    ['01', 'A 777 AB', 148000000, null, 'vip', 1, 1, 0, 0, 'sold'],
    ['01', 'Z 001 ZZ', 172000000, null, 'vip', 1, 1, 0, 0, 'sold'],
    ['30', 'M 777 MS', 95000000, null, 'repeated', 1, 1, 0, 0, 'sold'],
    ['40', 'A 888 FA', 82000000, null, 'repeated', 0, 1, 0, 0, 'sold'],
    ['01', 'K 202 KA', 44000000, null, 'mirror', 0, 0, 0, 0, 'pending']
  ];

  const all = [
    ...curated,
    ...extraSpecs.map(([r, n, p, cat, pop, prem, offer, auc]) => [
      r, n, p, offer ? Math.round(p * 1.15) : null, cat, pop, prem, offer, auc, 'available'
    ]),
    ...soldItems
  ];

  const now = Date.now();
  return all.map(([region, number, price, origPrice, cat, pop, prem, offer, auc, status], idx) => {
    const cleanNum = number.toUpperCase().trim();
    const digitsOnly = cleanNum.replace(/[^0-9]/g, '');
    const lettersOnly = cleanNum.replace(/[^A-Z]/g, '');
    const fullPlate = `${region} ${cleanNum}`;
    const regionObj = UZ_REGIONS.find((x) => x.code === region) || UZ_REGIONS[0];
    const auctionEnd = auc ? new Date(now + (12 + (idx % 72)) * 3600 * 1000).toISOString() : null;
    const imgUrl = SHOWROOM_PHOTOS[idx % SHOWROOM_PHOTOS.length];

    return {
      region_code: region,
      plate_number: cleanNum,
      full_plate: fullPlate,
      digits_only: digitsOnly,
      letters_only: lettersOnly,
      price,
      original_price: origPrice,
      category: cat,
      is_popular: pop,
      is_premium: prem,
      is_special_offer: offer,
      is_auction: auc,
      auction_end_at: auctionEnd,
      auction_bids: auc ? 3 + (idx % 14) : 0,
      status,
      image_url: imgUrl,
      description_uz: `${regionObj.uz} uchun ${fullPlate} rasmiy namunadagi eksklyuziv avtoraqam.`,
      description_ru: `Эксклюзивный автомобильный номер ${fullPlate} для региона ${regionObj.ru}.`,
      description_en: `Exclusive vehicle license plate ${fullPlate} registered for ${regionObj.en}.`
    };
  });
}

export function seedDatabase(db) {
  const countRow = db.prepare('SELECT COUNT(*) AS cnt FROM plates').get();
  if (countRow && countRow.cnt > 0) {
    return;
  }

  const plates = buildPlateCatalog();
  const insertPlate = db.prepare(`
    INSERT INTO plates (
      region_code, plate_number, full_plate, digits_only, letters_only,
      price, original_price, category, is_popular, is_premium,
      is_special_offer, is_auction, auction_end_at, auction_bids,
      status, image_url, description_uz, description_ru, description_en, created_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  db.exec('BEGIN IMMEDIATE');
  try {
    const now = Date.now();
    plates.forEach((p, idx) => {
      // Spread created_at over recent days so "Recently added" sorting is realistic
      const createdAt = new Date(now - (plates.length - idx) * 1800 * 1000)
        .toISOString()
        .slice(0, 19)
        .replace('T', ' ');
      insertPlate.run(
        p.region_code,
        p.plate_number,
        p.full_plate,
        p.digits_only,
        p.letters_only,
        p.price,
        p.original_price,
        p.category,
        p.is_popular,
        p.is_premium,
        p.is_special_offer,
        p.is_auction,
        p.auction_end_at,
        p.auction_bids,
        p.status,
        p.image_url,
        p.description_uz,
        p.description_ru,
        p.description_en,
        createdAt
      );
    });

    // Seed a demonstration customer account
    const demoCustomerEmail = 'demo@avtoraqam.uz';
    const demoCustomerHash = hashPassword('DemoUser2026!');
    const custRes = db.prepare(`
      INSERT INTO customers (full_name, phone, email, city, password_hash)
      VALUES (?, ?, ?, ?, ?)
    `).run('Sardorbek Karimov (Demo)', '+998 90 555 01 01', demoCustomerEmail, 'Toshkent', demoCustomerHash);
    const demoCustId = Number(custRes.lastInsertRowid);

    // Seed demonstration orders across current and prior months so financial dashboard & charts work immediately
    const soldRows = db.prepare("SELECT id, full_plate, region_code, price FROM plates WHERE status = 'sold'").all();
    const pendingRow = db.prepare("SELECT id, full_plate, region_code, price FROM plates WHERE status = 'pending' LIMIT 1").get();

    const today = new Date();
    const ym = (offsetMonths, day = 12) => {
      const d = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() + offsetMonths, day, 11, 30, 0));
      return {
        isoDate: d.toISOString().slice(0, 10),
        ts: d.toISOString().slice(0, 19).replace('T', ' ')
      };
    };

    const insertOrder = db.prepare(`
      INSERT INTO orders (
        order_code, customer_id, customer_name, customer_phone, customer_email,
        delivery_city, notes, total_amount, status, is_demo, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
    `);
    const insertOrderItem = db.prepare(`
      INSERT INTO order_items (order_id, plate_id, full_plate, region_code, price)
      VALUES (?, ?, ?, ?, ?)
    `);
    const insertTx = db.prepare(`
      INSERT INTO transactions (tx_type, ref_code, title, amount, tx_date, is_demo, created_at)
      VALUES (?, ?, ?, ?, ?, 1, ?)
    `);

    const demoDates = [ym(0, 4), ym(0, 9), ym(-1, 18), ym(-2, 14)];
    const demoBuyers = [
      ['Azizbek Tursunov (Demo)', '+998 90 111 22 33', 'Toshkent'],
      ['Dilshod Rakhimov (Demo)', '+998 93 444 55 66', 'Toshkent'],
      ['Javohir Alimov (Demo)', '+998 99 777 12 34', 'Samarqand'],
      ['Farrux Qodirov (Demo)', '+998 91 333 98 76', "Farg'ona"]
    ];

    soldRows.forEach((pl, idx) => {
      const code = `#AVT-${1001 + idx}`;
      const dt = demoDates[idx % demoDates.length];
      const buyer = demoBuyers[idx % demoBuyers.length];
      const oRes = insertOrder.run(
        code,
        idx === 0 ? demoCustId : null,
        buyer[0],
        buyer[1],
        'demo@avtoraqam.uz',
        buyer[2],
        'Demonstration confirmed order record',
        pl.price,
        'confirmed',
        dt.ts,
        dt.ts
      );
      const oid = Number(oRes.lastInsertRowid);
      insertOrderItem.run(oid, pl.id, pl.full_plate, pl.region_code, pl.price);
      insertTx.run('income', code, `Tasdiqlangan sotuv: ${pl.full_plate}`, pl.price, dt.isoDate, dt.ts);
    });

    if (pendingRow) {
      const dt = ym(0, Math.min(today.getUTCDate(), 25));
      const pRes = insertOrder.run(
        '#AVT-1005',
        demoCustId,
        'Sardorbek Karimov (Demo)',
        '+998 90 555 01 01',
        demoCustomerEmail,
        'Toshkent',
        'Demonstration pending reservation',
        pendingRow.price,
        'pending',
        dt.ts,
        dt.ts
      );
      insertOrderItem.run(Number(pRes.lastInsertRowid), pendingRow.id, pendingRow.full_plate, pendingRow.region_code, pendingRow.price);
    }

    // Seed one canceled demo order (does not count toward revenue)
    const availSample = db.prepare("SELECT id, full_plate, region_code, price FROM plates WHERE status = 'available' LIMIT 1").get();
    if (availSample) {
      const dt = ym(-1, 22);
      const cRes = insertOrder.run(
        '#AVT-1006',
        null,
        'Bekzod Umarov (Demo)',
        '+998 94 202 30 40',
        '',
        'Buxoro',
        'Demonstration canceled order',
        availSample.price,
        'canceled',
        dt.ts,
        dt.ts
      );
      insertOrderItem.run(Number(cRes.lastInsertRowid), availSample.id, availSample.full_plate, availSample.region_code, availSample.price);
    }

    // Seed demonstration expenses across current & previous months
    const insertExp = db.prepare(`
      INSERT INTO expenses (title, amount, category, expense_date, description, is_demo, created_at)
      VALUES (?, ?, ?, ?, ?, 1, ?)
    `);

    const demoExpenses = [
      ['Showroom & Digital Marketing (Demo)', 18500000, 'marketing', ym(0, 3), 'Targeted automotive campaign across Uzbekistan'],
      ['Platform Cloud & Security (Demo)', 6400000, 'hosting', ym(0, 6), 'Server hosting, SSL & monitoring'],
      ['Customer Concierge Operations (Demo)', 14000000, 'operations', ym(0, 8), 'Call center & document processing staff'],
      ['Showroom Rent & Utilities (Demo)', 22000000, 'office', ym(-1, 5), 'Monthly showroom maintenance'],
      ['Telegram Channel Promotion (Demo)', 9500000, 'marketing', ym(-1, 15), 'Partner channel placements'],
      ['Legal & Compliance Advisory (Demo)', 11000000, 'operations', ym(-2, 10), 'Consultation & operational documentation']
    ];

    demoExpenses.forEach(([title, amount, cat, dt, desc]) => {
      insertExp.run(title, amount, cat, dt.isoDate, desc, dt.ts);
      insertTx.run('expense', 'EXP-DEMO', title, amount, dt.isoDate, dt.ts);
    });

    db.exec('COMMIT');
  } catch (err) {
    db.exec('ROLLBACK');
    throw err;
  }
}
