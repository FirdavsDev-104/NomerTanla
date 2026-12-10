const ADMIN_I18N = {
  uz: {
    auth_login_title: 'Administrator kirishi',
    auth_login_sub: "Boshqaruv paneliga kirish uchun login va parolni kiriting.",
    auth_setup_title: 'Birinchi administratorni sozlash',
    auth_setup_sub: "Tizimda hali administrator yaratilmagan. Birinchi kirish hisobini o'rnating.",
    auth_env_note: "Server .env orqali ADMIN_PASSCODE faollashtirilgan.",
    lbl_username: 'Foydalanuvchi nomi',
    lbl_password: 'Parol',
    btn_login: 'Kirish',
    btn_create_admin: 'Administratorni yaratish',
    back_to_store: '← Asosiy bozorga qaytish',
    nav_overview: "Umumiy ko'rinish",
    nav_plates: 'Raqamlarni boshqarish',
    nav_orders: 'Buyurtmalar',
    nav_financials: 'Moliyaviy boshqaruv',
    nav_telegram: 'Telegram Bot',
    btn_logout: 'Chiqish',
    kpi_total_plates: 'Jami raqamlar',
    kpi_available: 'Sotuvda mavjud',
    kpi_sold: 'Sotilgan raqamlar',
    kpi_active_orders: 'Faol buyurtmalar',
    kpi_pending_orders: 'Kutilayotgan buyurtmalar',
    kpi_monthly_rev: 'Oylik tushum',
    kpi_monthly_exp: 'Oylik xarajatlar',
    kpi_monthly_net: 'Sof oylik foyda',
    add_plate_title: "Yangi avtoraqam qo'shish",
    btn_add_plate: "Raqam qo'shish",
    btn_edit: 'Tahrirlash',
    btn_delete: "O'chirish",
    btn_confirm: 'Tasdiqlash',
    btn_cancel_order: 'Bekor qilish',
    btn_details: 'Batafsil',
    fin_notice:
      "Namoyish moliyaviy hisoboti: faqat 'Tasdiqlangan' (Confirmed) buyurtmalar tushum sifatida hisoblanadi. Boshlang'ich namoyish yozuvlari va siz qo'shgan yozuvlar alohida belgilangan.",
    fin_net_formula: 'Sof foyda = Tasdiqlangan tushum − Qayd etilgan xarajatlar',
    fin_completed: 'Tasdiqlangan buyurtmalar',
    fin_canceled: 'Bekor qilinganlar',
    fin_avg: "O'rtacha buyurtma",
    add_expense_title: "Yangi xarajat qo'shish",
    btn_add_expense: "Xarajat qo'shish",
    tg_send_summary: 'Telegramga hisobot yuborish'
  },
  ru: {
    auth_login_title: 'Вход администратора',
    auth_login_sub: 'Введите логин и пароль для доступа к панели управления.',
    auth_setup_title: 'Настройка первого администратора',
    auth_setup_sub: 'Учетная запись администратора еще не создана. Создайте первый пароль.',
    auth_env_note: 'Пароль администратора управляется через ADMIN_PASSCODE в .env.',
    lbl_username: 'Имя пользователя',
    lbl_password: 'Пароль',
    btn_login: 'Войти',
    btn_create_admin: 'Создать администратора',
    back_to_store: '← На главный сайт',
    nav_overview: 'Обзор',
    nav_plates: 'Raqamlarni boshqarish',
    nav_orders: 'Buyurtmalar',
    nav_financials: 'Финансы',
    nav_telegram: 'Telegram Бот',
    btn_logout: 'Выйти',
    kpi_total_plates: 'Всего номеров',
    kpi_available: 'Доступно',
    kpi_sold: 'Продано',
    kpi_active_orders: 'Активные заказы',
    kpi_pending_orders: 'Ожидают подтверждения',
    kpi_monthly_rev: 'Выручка за месяц',
    kpi_monthly_exp: 'Расходы за месяц',
    kpi_monthly_net: 'Чистая прибыль',
    add_plate_title: 'Добавить новый номер',
    btn_add_plate: 'Добавить номер',
    btn_edit: 'Изменить',
    btn_delete: 'Удалить',
    btn_confirm: 'Подтвердить',
    btn_cancel_order: 'Отменить',
    btn_details: 'Детали',
    fin_notice:
      'Демонстрационная финансовая отчетность: в выручку засчитываются только подтвержденные заказы. Демо-записи и новые операции помечены отдельно.',
    fin_net_formula: 'Чистая прибыль = Подтвержденная выручка − Расходы',
    fin_completed: 'Подтвержденные заказы',
    fin_canceled: 'Отмененные',
    fin_avg: 'Средний чек',
    add_expense_title: 'Добавить расход',
    btn_add_expense: 'Сохранить расход',
    tg_send_summary: 'Отправить сводку в Telegram'
  },
  en: {
    auth_login_title: 'Administrator Sign In',
    auth_login_sub: 'Enter your credentials to access AVTO RAQAM operations.',
    auth_setup_title: 'First-Run Admin Setup',
    auth_setup_sub: 'No administrator account exists yet. Create your initial admin credentials.',
    auth_env_note: 'Admin access is managed via server ADMIN_PASSCODE environment variable.',
    lbl_username: 'Username',
    lbl_password: 'Password',
    btn_login: 'Sign In',
    btn_create_admin: 'Create Admin Account',
    back_to_store: '← Back to Marketplace',
    nav_overview: 'Overview',
    nav_plates: 'Raqamlarni boshqarish',
    nav_orders: 'Buyurtmalar',
    nav_financials: 'Financial Management',
    nav_telegram: 'Telegram Bot',
    btn_logout: 'Sign Out',
    kpi_total_plates: 'Total Numbers',
    kpi_available: 'Available Numbers',
    kpi_sold: 'Sold Numbers',
    kpi_active_orders: 'Active Orders',
    kpi_pending_orders: 'Pending Orders',
    kpi_monthly_rev: 'Monthly Revenue',
    kpi_monthly_exp: 'Monthly Expenses',
    kpi_monthly_net: 'Monthly Net Income',
    add_plate_title: 'Add New License Plate',
    btn_add_plate: 'Add License Plate',
    btn_edit: 'Edit',
    btn_delete: 'Delete',
    btn_confirm: 'Confirm',
    btn_cancel_order: 'Cancel',
    btn_details: 'Details',
    fin_notice:
      'Demonstration Financial Records: Only confirmed orders count toward revenue. Seeded baseline records and interactive records are clearly labeled.',
    fin_net_formula: 'Net Profit = Confirmed Revenue − Recorded Expenses',
    fin_completed: 'Completed Orders',
    fin_canceled: 'Canceled Orders',
    fin_avg: 'Average Order Value',
    add_expense_title: 'Record Manual Expense',
    btn_add_expense: 'Add Expense',
    tg_send_summary: 'Send Summary to Telegram'
  }
};

const adminState = {
  lang: localStorage.getItem('avto_raqam_lang') || 'uz',
  theme: localStorage.getItem('avto_raqam_theme') || 'light',
  token: null,
  admin: null,
  needsSetup: false,
  envPasscodeActive: false,
  section: 'overview',
  regions: [],
  finMonth: String(new Date().getUTCMonth() + 1).padStart(2, '0'),
  finYear: String(new Date().getUTCFullYear()),
  finStartDate: '',
  finEndDate: ''
};

function t(key) {
  return ADMIN_I18N[adminState.lang]?.[key] ?? ADMIN_I18N.uz[key] ?? key;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function formatUZS(num) {
  return Number(num || 0).toLocaleString('en-US') + ' UZS';
}

function showToast(msg, type = 'info') {
  const stack = document.getElementById('toastStack');
  const el = document.createElement('div');
  el.className = `toast toast-${type}`;
  el.textContent = msg;
  stack.appendChild(el);
  setTimeout(() => el.remove(), 3500);
}

async function adminFetch(url, options = {}) {
  const headers = { ...(options.headers || {}) };
  if (options.body && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json';
  }
  if (adminState.token) {
    headers.Authorization = `Bearer ${adminState.token}`;
  }
  const resp = await fetch(url, { ...options, headers });
  const data = await resp.json().catch(() => ({}));
  if (resp.status === 401 && adminState.token) {
    adminState.token = null;
    adminState.admin = null;
    showAuthView();
  }
  if (!resp.ok) {
    throw new Error(data.error || `HTTP ${resp.status}`);
  }
  return data;
}

function applyTheme(theme) {
  adminState.theme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', adminState.theme);
  localStorage.setItem('avto_raqam_theme', adminState.theme);
}

function applyLanguage(lang) {
  adminState.lang = ADMIN_I18N[lang] ? lang : 'uz';
  localStorage.setItem('avto_raqam_lang', adminState.lang);
  document.querySelectorAll('.lang-btn').forEach((b) => {
    b.classList.toggle('active', b.dataset.lang === adminState.lang);
  });
  document.querySelectorAll('[data-admin-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.adminI18n);
  });
  updateAuthCopy();
  if (adminState.token) {
    loadSection(adminState.section);
  }
}

function updateAuthCopy() {
  const heading = document.getElementById('authHeading');
  const sub = document.getElementById('authSubheading');
  const btn = document.getElementById('adminAuthSubmit');
  const nameGroup = document.getElementById('setupNameGroup');
  const notice = document.getElementById('authNotice');

  if (adminState.needsSetup) {
    heading.textContent = t('auth_setup_title');
    sub.textContent = t('auth_setup_sub');
    btn.textContent = t('btn_create_admin');
    nameGroup.hidden = false;
    notice.hidden = true;
  } else {
    heading.textContent = t('auth_login_title');
    sub.textContent = t('auth_login_sub');
    btn.textContent = t('btn_login');
    nameGroup.hidden = true;
    if (adminState.envPasscodeActive) {
      notice.textContent = t('auth_env_note');
      notice.hidden = false;
    } else {
      notice.hidden = true;
    }
  }
}

function showAuthView() {
  document.getElementById('adminWorkspace').hidden = true;
  document.getElementById('adminAuthView').hidden = false;
  updateAuthCopy();
}

function showWorkspaceView() {
  document.getElementById('adminAuthView').hidden = true;
  document.getElementById('adminWorkspace').hidden = false;
  document.getElementById('adminUserLabel').textContent = adminState.admin?.username || 'admin';
  loadSection(adminState.section);
}

function openAdminModal(title, html) {
  document.getElementById('adminModalTitle').textContent = title;
  document.getElementById('adminModalBody').innerHTML = html;
  document.getElementById('adminModalBackdrop').hidden = false;
}

function closeAdminModal() {
  document.getElementById('adminModalBackdrop').hidden = true;
}

function buildPlateMini(region, number) {
  return `
    <div class="uz-plate uz-plate-xs">
      <div class="uz-plate-region">${escapeHtml(region)}</div>
      <div class="uz-plate-number">${escapeHtml(number)}</div>
      <div class="uz-plate-flag">
        <span class="uz-flag-stripes"><i></i><i></i><i></i></span>
        <span class="uz-code">UZ</span>
      </div>
    </div>
  `;
}

// ============================================================================
// SECTION ROUTER
// ============================================================================
async function loadSection(section) {
  adminState.section = section;
  document.querySelectorAll('.admin-nav-btn[data-section]').forEach((b) => {
    b.classList.toggle('active', b.dataset.section === section);
  });

  const titleKey = {
    overview: 'nav_overview',
    plates: 'nav_plates',
    orders: 'nav_orders',
    financials: 'nav_financials',
    telegram: 'nav_telegram'
  }[section];
  document.getElementById('topbarSectionTitle').textContent = t(titleKey);

  if (section === 'overview') await renderOverview();
  else if (section === 'plates') await renderPlatesManagement();
  else if (section === 'orders') await renderOrdersManagement();
  else if (section === 'financials') await renderFinancials();
  else if (section === 'telegram') await renderTelegramLogs();
}

// 1. OVERVIEW
async function renderOverview() {
  const container = document.getElementById('adminContent');
  container.innerHTML = '<div class="skeleton-card" style="height:180px;"></div>';

  try {
    const data = await adminFetch('/api/admin/overview');
    const o = data.overview;

    container.innerHTML = `
      <div class="kpi-grid">
        <div class="kpi-card"><span class="kpi-label">${escapeHtml(t('kpi_total_plates'))}</span><strong class="kpi-value tabular-nums">${o.totalNumbers}</strong></div>
        <div class="kpi-card"><span class="kpi-label">${escapeHtml(t('kpi_available'))}</span><strong class="kpi-value tabular-nums" style="color:var(--success);">${o.availableNumbers}</strong></div>
        <div class="kpi-card"><span class="kpi-label">${escapeHtml(t('kpi_sold'))}</span><strong class="kpi-value tabular-nums">${o.soldNumbers}</strong></div>
        <div class="kpi-card"><span class="kpi-label">${escapeHtml(t('kpi_active_orders'))}</span><strong class="kpi-value tabular-nums">${o.activeOrders}</strong></div>
        <div class="kpi-card"><span class="kpi-label">${escapeHtml(t('kpi_pending_orders'))}</span><strong class="kpi-value tabular-nums" style="color:var(--warning);">${o.pendingOrders}</strong></div>
        <div class="kpi-card"><span class="kpi-label">${escapeHtml(t('kpi_monthly_rev'))}</span><strong class="kpi-value tabular-nums">${escapeHtml(formatUZS(o.monthlyRevenue))}</strong></div>
        <div class="kpi-card"><span class="kpi-label">${escapeHtml(t('kpi_monthly_exp'))}</span><strong class="kpi-value tabular-nums">${escapeHtml(formatUZS(o.monthlyExpenses))}</strong></div>
        <div class="kpi-card"><span class="kpi-label">${escapeHtml(t('kpi_monthly_net'))}</span><strong class="kpi-value tabular-nums" style="color:${o.monthlyNetIncome >= 0 ? 'var(--success)' : 'var(--danger)'};">${escapeHtml(formatUZS(o.monthlyNetIncome))}</strong></div>
      </div>

      <div class="panel-card">
        <div class="panel-head">
          <h3>So'nggi buyurtmalar</h3>
          <button type="button" class="btn-outline-sm" id="ovGoOrders">${escapeHtml(t('nav_orders'))}</button>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Mijoz</th>
                <th>Telefon</th>
                <th>Raqamlar</th>
                <th>Summa</th>
                <th>Holat</th>
              </tr>
            </thead>
            <tbody>
              ${
                data.recentOrders.length
                  ? data.recentOrders
                      .map(
                        (ord) => `
                  <tr>
                    <td class="tabular-nums"><strong>${escapeHtml(ord.order_code)}</strong></td>
                    <td>${escapeHtml(ord.customer_name)}</td>
                    <td class="tabular-nums">${escapeHtml(ord.customer_phone)}</td>
                    <td style="font-family:var(--font-mono);">${escapeHtml((ord.items || []).map((i) => i.full_plate).join(', '))}</td>
                    <td class="tabular-nums">${escapeHtml(formatUZS(ord.total_amount))}</td>
                    <td class="status-text-${ord.status}">${escapeHtml(ord.status.toUpperCase())}</td>
                  </tr>
                `
                      )
                      .join('')
                  : '<tr><td colspan="6">Buyurtmalar yo\'q</td></tr>'
              }
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById('ovGoOrders')?.addEventListener('click', () => loadSection('orders'));
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// 2. RAQAMLARNI BOSHQARISH (NUMBER MANAGEMENT)
async function renderPlatesManagement() {
  const container = document.getElementById('adminContent');
  const regionOptions = adminState.regions
    .map((r) => `<option value="${r.code}">${escapeHtml(r.code)} — ${escapeHtml(r[adminState.lang] || r.uz)}</option>`)
    .join('');

  container.innerHTML = `
    <div class="panel-card">
      <div class="panel-head">
        <h2>${escapeHtml(t('add_plate_title'))}</h2>
        <div id="livePlatePreview">${buildPlateMini('01', 'A 777 AA')}</div>
      </div>

      <form id="addPlateForm" style="display:flex;flex-direction:column;gap:14px;">
        <div class="admin-form-grid">
          <div class="form-group">
            <label>Hudud (Region)</label>
            <select id="apRegion" required>${regionOptions}</select>
          </div>
          <div class="form-group">
            <label>Davlat raqami (masalan: A 777 AA yoki 777 AAA)</label>
            <input type="text" id="apNumber" required placeholder="A 777 AA" />
          </div>
          <div class="form-group">
            <label>Narxi (UZS)</label>
            <input type="number" id="apPrice" required min="100000" step="100000" placeholder="45000000" />
          </div>
          <div class="form-group">
            <label>Kategoriya</label>
            <select id="apCategory">
              <option value="standard">Standard</option>
              <option value="repeated">Repeated (777, 888)</option>
              <option value="mirror">Mirror (101, 707)</option>
              <option value="sequential">Sequential (123)</option>
              <option value="vip">VIP</option>
            </select>
          </div>
          <div class="form-group">
            <label>Holati (Availability)</label>
            <select id="apStatus">
              <option value="available">Available</option>
              <option value="pending">Pending</option>
              <option value="sold">Sold</option>
            </select>
          </div>
          <div class="form-group">
            <label>Tashqi rasm URL (HTTPS)</label>
            <input type="url" id="apImage" placeholder="https://images.unsplash.com/..." />
          </div>
        </div>

        <div class="form-group">
          <label>Tavsif (Description)</label>
          <input type="text" id="apDesc" placeholder="Toshkent shahri uchun eksklyuziv raqam..." />
        </div>

        <div class="checkbox-row">
          <label class="checkbox-label"><input type="checkbox" id="apPremium" /> Premium</label>
          <label class="checkbox-label"><input type="checkbox" id="apPopular" /> Popular</label>
          <label class="checkbox-label"><input type="checkbox" id="apOffer" /> Special Offer</label>
          <label class="checkbox-label"><input type="checkbox" id="apAuction" /> Auction</label>
        </div>

        <div>
          <button type="submit" class="btn-primary">${escapeHtml(t('btn_add_plate'))}</button>
        </div>
      </form>
    </div>

    <div class="panel-card">
      <div class="panel-head">
        <h3>Mavjud raqamlar ro'yxati</h3>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <input type="text" id="apSearch" placeholder="Raqam qidirish..." style="padding:8px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-surface);" />
          <select id="apFilterStatus" style="padding:8px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-surface);">
            <option value="all">Barchasi</option>
            <option value="available">Available</option>
            <option value="pending">Pending</option>
            <option value="sold">Sold</option>
          </select>
        </div>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Raqam</th>
              <th>Hudud</th>
              <th>Narx</th>
              <th>Kategoriya</th>
              <th>Holat</th>
              <th>Amallar</th>
            </tr>
          </thead>
          <tbody id="adminPlatesTbody"></tbody>
        </table>
      </div>
    </div>
  `;

  const updatePreview = () => {
    const reg = document.getElementById('apRegion').value || '01';
    const num = (document.getElementById('apNumber').value || 'A 777 AA').toUpperCase();
    document.getElementById('livePlatePreview').innerHTML = buildPlateMini(reg, num);
  };
  document.getElementById('apRegion').addEventListener('change', updatePreview);
  document.getElementById('apNumber').addEventListener('input', updatePreview);

  document.getElementById('addPlateForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await adminFetch('/api/admin/plates', {
        method: 'POST',
        body: JSON.stringify({
          region_code: document.getElementById('apRegion').value,
          plate_number: document.getElementById('apNumber').value,
          price: Number(document.getElementById('apPrice').value),
          category: document.getElementById('apCategory').value,
          status: document.getElementById('apStatus').value,
          image_url: document.getElementById('apImage').value.trim(),
          description_uz: document.getElementById('apDesc').value.trim(),
          is_premium: document.getElementById('apPremium').checked,
          is_popular: document.getElementById('apPopular').checked,
          is_special_offer: document.getElementById('apOffer').checked,
          is_auction: document.getElementById('apAuction').checked
        })
      });
      e.target.reset();
      updatePreview();
      showToast('Raqam bazaga qo\'shildi va katalogga chiqdi!', 'success');
      await loadAdminPlatesTable();
    } catch (err) {
      showToast(err.message, 'error');
    }
  });

  document.getElementById('apSearch').addEventListener('input', loadAdminPlatesTable);
  document.getElementById('apFilterStatus').addEventListener('change', loadAdminPlatesTable);
  await loadAdminPlatesTable();
}

async function loadAdminPlatesTable() {
  const q = document.getElementById('apSearch')?.value.trim() || '';
  const status = document.getElementById('apFilterStatus')?.value || 'all';
  const tbody = document.getElementById('adminPlatesTbody');
  if (!tbody) return;

  try {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (status !== 'all') params.set('status', status);
    const { items } = await adminFetch(`/api/admin/plates?${params.toString()}`);

    tbody.innerHTML = items
      .map(
        (p) => `
        <tr>
          <td>${buildPlateMini(p.region_code, p.plate_number)}</td>
          <td class="tabular-nums">${escapeHtml(p.region_code)}</td>
          <td class="tabular-nums"><strong>${escapeHtml(formatUZS(p.price))}</strong></td>
          <td>${escapeHtml(p.category)}${p.is_premium ? ' · Premium' : ''}</td>
          <td class="status-text-${p.status}">${escapeHtml(p.status.toUpperCase())}</td>
          <td>
            <div style="display:flex;gap:6px;">
              <button type="button" class="btn-outline-sm" data-edit-plate="${p.id}">${escapeHtml(t('btn_edit'))}</button>
              <button type="button" class="btn-outline-sm" style="color:var(--danger);" data-del-plate="${p.id}">${escapeHtml(t('btn_delete'))}</button>
            </div>
          </td>
        </tr>
      `
      )
      .join('');

    tbody.querySelectorAll('[data-edit-plate]').forEach((btn) => {
      const id = Number(btn.dataset.editPlate);
      const plate = items.find((x) => x.id === id);
      if (plate) btn.addEventListener('click', () => openEditPlateModal(plate));
    });

    tbody.querySelectorAll('[data-del-plate]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = Number(btn.dataset.delPlate);
        try {
          await adminFetch(`/api/admin/plates/${id}`, { method: 'DELETE' });
          showToast('Raqam o\'chirildi', 'info');
          await loadAdminPlatesTable();
        } catch (err) {
          showToast(err.message, 'error');
        }
      });
    });
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function openEditPlateModal(plate) {
  const regionOptions = adminState.regions
    .map(
      (r) =>
        `<option value="${r.code}" ${r.code === plate.region_code ? 'selected' : ''}>${escapeHtml(r.code)} — ${escapeHtml(
          r.uz
        )}</option>`
    )
    .join('');

  openAdminModal(
    `Tahrirlash: ${plate.full_plate}`,
    `
      <form id="editPlateForm" style="display:flex;flex-direction:column;gap:12px;">
        <div class="form-row-2">
          <div class="form-group">
            <label>Hudud</label>
            <select id="epRegion">${regionOptions}</select>
          </div>
          <div class="form-group">
            <label>Raqam</label>
            <input type="text" id="epNumber" required value="${escapeHtml(plate.plate_number)}" />
          </div>
        </div>
        <div class="form-row-2">
          <div class="form-group">
            <label>Narxi (UZS)</label>
            <input type="number" id="epPrice" required value="${plate.price}" />
          </div>
          <div class="form-group">
            <label>Holati</label>
            <select id="epStatus">
              <option value="available" ${plate.status === 'available' ? 'selected' : ''}>Available</option>
              <option value="pending" ${plate.status === 'pending' ? 'selected' : ''}>Pending</option>
              <option value="sold" ${plate.status === 'sold' ? 'selected' : ''}>Sold</option>
            </select>
          </div>
        </div>
        <div class="form-group">
          <label>Tashqi rasm URL</label>
          <input type="url" id="epImage" value="${escapeHtml(plate.image_url)}" />
        </div>
        <div class="form-group">
          <label>Tavsif</label>
          <input type="text" id="epDesc" value="${escapeHtml(plate.description_uz)}" />
        </div>
        <div class="checkbox-row">
          <label class="checkbox-label"><input type="checkbox" id="epPremium" ${plate.is_premium ? 'checked' : ''} /> Premium</label>
          <label class="checkbox-label"><input type="checkbox" id="epPopular" ${plate.is_popular ? 'checked' : ''} /> Popular</label>
          <label class="checkbox-label"><input type="checkbox" id="epOffer" ${plate.is_special_offer ? 'checked' : ''} /> Special Offer</label>
        </div>
        <button type="submit" class="btn-primary btn-full">Saqlash</button>
      </form>
    `
  );

  document.getElementById('editPlateForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await adminFetch(`/api/admin/plates/${plate.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          region_code: document.getElementById('epRegion').value,
          plate_number: document.getElementById('epNumber').value,
          price: Number(document.getElementById('epPrice').value),
          status: document.getElementById('epStatus').value,
          image_url: document.getElementById('epImage').value.trim(),
          description_uz: document.getElementById('epDesc').value.trim(),
          is_premium: document.getElementById('epPremium').checked,
          is_popular: document.getElementById('epPopular').checked,
          is_special_offer: document.getElementById('epOffer').checked
        })
      });
      closeAdminModal();
      showToast('Raqam yangilandi', 'success');
      await loadAdminPlatesTable();
    } catch (err) {
      showToast(err.message, 'error');
    }
  });
}

// 3. BUYURTMALAR (ORDER MANAGEMENT)
async function renderOrdersManagement() {
  const container = document.getElementById('adminContent');
  container.innerHTML = `
    <div class="panel-card">
      <div class="panel-head">
        <h2>Buyurtmalar</h2>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <input type="text" id="ordSearch" placeholder="ID, ism yoki telefon..." style="padding:8px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-surface);" />
          <select id="ordStatusFilter" style="padding:8px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-surface);">
            <option value="all">Barcha holatlar</option>
            <option value="pending">Pending</option>
            <option value="confirmed">Confirmed</option>
            <option value="canceled">Canceled</option>
          </select>
        </div>
      </div>

      <div class="table-wrap">
        <table class="data-table">
          <thead>
            <tr>
              <th>Order ID</th>
              <th>Mijoz</th>
              <th>Telefon</th>
              <th>Tanlangan raqam</th>
              <th>Jami summa</th>
              <th>Sana</th>
              <th>Holat</th>
              <th>Amallar</th>
            </tr>
          </thead>
          <tbody id="adminOrdersTbody"></tbody>
        </table>
      </div>
    </div>
  `;

  document.getElementById('ordSearch').addEventListener('input', loadAdminOrdersTable);
  document.getElementById('ordStatusFilter').addEventListener('change', loadAdminOrdersTable);
  await loadAdminOrdersTable();
}

async function loadAdminOrdersTable() {
  const q = document.getElementById('ordSearch')?.value.trim() || '';
  const status = document.getElementById('ordStatusFilter')?.value || 'all';
  const tbody = document.getElementById('adminOrdersTbody');
  if (!tbody) return;

  try {
    const params = new URLSearchParams();
    if (q) params.set('q', q);
    if (status !== 'all') params.set('status', status);
    const { orders } = await adminFetch(`/api/admin/orders?${params.toString()}`);

    tbody.innerHTML = orders.length
      ? orders
          .map(
            (o) => `
          <tr>
            <td class="tabular-nums"><strong>${escapeHtml(o.order_code)}</strong>${o.is_demo ? ' <span style="color:var(--text-muted);font-size:0.75rem;">(Demo)</span>' : ''}</td>
            <td>${escapeHtml(o.customer_name)}</td>
            <td class="tabular-nums">${escapeHtml(o.customer_phone)}</td>
            <td style="font-family:var(--font-mono);">${escapeHtml((o.items || []).map((i) => i.full_plate).join(', '))}</td>
            <td class="tabular-nums"><strong>${escapeHtml(formatUZS(o.total_amount))}</strong></td>
            <td class="tabular-nums">${escapeHtml(String(o.created_at).slice(0, 10))}</td>
            <td class="status-text-${o.status}">${escapeHtml(o.status.toUpperCase())}</td>
            <td>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn-outline-sm" data-ord-view="${o.id}">${escapeHtml(t('btn_details'))}</button>
                ${
                  o.status !== 'confirmed'
                    ? `<button type="button" class="btn-primary-sm" data-ord-status="confirmed" data-ord-id="${o.id}">${escapeHtml(t('btn_confirm'))}</button>`
                    : ''
                }
                ${
                  o.status !== 'canceled'
                    ? `<button type="button" class="btn-outline-sm" style="color:var(--danger);" data-ord-status="canceled" data-ord-id="${o.id}">${escapeHtml(t('btn_cancel_order'))}</button>`
                    : ''
                }
              </div>
            </td>
          </tr>
        `
          )
          .join('')
      : '<tr><td colspan="8">Buyurtmalar topilmadi</td></tr>';

    tbody.querySelectorAll('[data-ord-view]').forEach((btn) => {
      const o = orders.find((x) => x.id === Number(btn.dataset.ordView));
      if (o) {
        btn.addEventListener('click', () => {
          openAdminModal(
            `Buyurtma ${o.order_code}`,
            `
              <div class="receipt-box">
                <div class="receipt-row"><span>Mijoz</span><strong>${escapeHtml(o.customer_name)}</strong></div>
                <div class="receipt-row"><span>Telefon</span><strong>${escapeHtml(o.customer_phone)}</strong></div>
                <div class="receipt-row"><span>Shahar</span><strong>${escapeHtml(o.delivery_city)}</strong></div>
                <div class="receipt-row"><span>Raqamlar</span><strong style="font-family:var(--font-mono);">${escapeHtml(
                  (o.items || []).map((i) => i.full_plate).join(', ')
                )}</strong></div>
                <div class="receipt-row"><span>Summa</span><strong class="tabular-nums">${escapeHtml(formatUZS(o.total_amount))}</strong></div>
                <div class="receipt-row"><span>Holat</span><strong class="status-text-${o.status}">${escapeHtml(o.status.toUpperCase())}</strong></div>
                <div class="receipt-row"><span>Izoh</span><span>${escapeHtml(o.notes || '—')}</span></div>
              </div>
            `
          );
        });
      }
    });

    tbody.querySelectorAll('[data-ord-status]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = Number(btn.dataset.ordId);
        const nextStatus = btn.dataset.ordStatus;
        try {
          await adminFetch(`/api/admin/orders/${id}/status`, {
            method: 'PATCH',
            body: JSON.stringify({ status: nextStatus })
          });
          showToast(`Buyurtma holati: ${nextStatus}`, 'success');
          await loadAdminOrdersTable();
        } catch (err) {
          showToast(err.message, 'error');
        }
      });
    });
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// 4. FINANCIAL MANAGEMENT
async function renderFinancials() {
  const container = document.getElementById('adminContent');
  container.innerHTML = '<div class="skeleton-card" style="height:220px;"></div>';

  try {
    const params = new URLSearchParams({ month: adminState.finMonth, year: adminState.finYear });
    if (adminState.finStartDate && adminState.finEndDate) {
      params.set('startDate', adminState.finStartDate);
      params.set('endDate', adminState.finEndDate);
    }
    const data = await adminFetch(`/api/admin/financials?${params.toString()}`);
    const m = data.metrics;

    const monthOpts = Array.from({ length: 12 }, (_, idx) => {
      const mm = String(idx + 1).padStart(2, '0');
      return `<option value="${mm}" ${mm === adminState.finMonth ? 'selected' : ''}>${mm}</option>`;
    }).join('');
    const curYear = new Date().getUTCFullYear();
    const yearOpts = [curYear - 1, curYear, curYear + 1]
      .map((y) => `<option value="${y}" ${String(y) === adminState.finYear ? 'selected' : ''}>${y}</option>`)
      .join('');

    container.innerHTML = `
      <div class="demo-notice-box">
        <strong>${escapeHtml(t('fin_net_formula'))}</strong><br />
        ${escapeHtml(t('fin_notice'))}
      </div>

      <div class="panel-card">
        <div class="panel-head">
          <h3>Davr filtrlari</h3>
          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
            <select id="finMonthSel" style="padding:8px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-surface);">${monthOpts}</select>
            <select id="finYearSel" style="padding:8px 12px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-surface);">${yearOpts}</select>
            <input type="date" id="finStart" value="${escapeHtml(adminState.finStartDate)}" style="padding:7px 10px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-surface);" />
            <input type="date" id="finEnd" value="${escapeHtml(adminState.finEndDate)}" style="padding:7px 10px;border:1px solid var(--border);border-radius:var(--radius-sm);background:var(--bg-surface);" />
            <button type="button" id="finApplyBtn" class="btn-primary-sm">Qo'llash</button>
            <button type="button" id="finClearDatesBtn" class="btn-outline-sm">Oylik rejim</button>
          </div>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <span class="kpi-label">${escapeHtml(t('kpi_monthly_rev'))}</span>
          <strong class="kpi-value tabular-nums" style="color:var(--success);">${escapeHtml(formatUZS(m.confirmedRevenue))}</strong>
          <span style="font-size:0.75rem;color:var(--text-muted);">Demo: ${escapeHtml(formatUZS(m.demoRevenue))} · Live: ${escapeHtml(formatUZS(m.liveRevenue))}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">${escapeHtml(t('kpi_monthly_exp'))}</span>
          <strong class="kpi-value tabular-nums" style="color:var(--danger);">${escapeHtml(formatUZS(m.totalExpenses))}</strong>
          <span style="font-size:0.75rem;color:var(--text-muted);">Demo: ${escapeHtml(formatUZS(m.demoExpenses))} · Live: ${escapeHtml(formatUZS(m.liveExpenses))}</span>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">${escapeHtml(t('kpi_monthly_net'))}</span>
          <strong class="kpi-value tabular-nums" style="color:${m.netProfit >= 0 ? 'var(--accent)' : 'var(--danger)'};">${escapeHtml(formatUZS(m.netProfit))}</strong>
        </div>
        <div class="kpi-card">
          <span class="kpi-label">${escapeHtml(t('fin_avg'))}</span>
          <strong class="kpi-value tabular-nums">${escapeHtml(formatUZS(m.averageOrderValue))}</strong>
          <span style="font-size:0.75rem;color:var(--text-muted);">${escapeHtml(t('fin_completed'))}: ${m.completedOrders} · ${escapeHtml(t('fin_canceled'))}: ${m.canceledOrders}</span>
        </div>
      </div>

      <div class="charts-grid">
        <div class="panel-card">
          <div class="panel-head"><h3>Oylik daromad va xarajatlar taqqoslanishi (6 oy)</h3></div>
          <div class="chart-canvas-wrap"><canvas id="monthlyBarChart" width="680" height="260"></canvas></div>
        </div>
        <div class="panel-card">
          <div class="panel-head"><h3>Daromad / Xarajat nisbati</h3></div>
          <div class="chart-canvas-wrap"><canvas id="ratioDonutChart" width="320" height="260"></canvas></div>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-head"><h3>${escapeHtml(t('add_expense_title'))}</h3></div>
        <form id="addExpenseForm" class="admin-form-grid">
          <div class="form-group">
            <label>Xarajat nomi</label>
            <input type="text" id="expTitle" required placeholder="Telegram reklama" />
          </div>
          <div class="form-group">
            <label>Summa (UZS)</label>
            <input type="number" id="expAmount" required min="1000" step="10000" placeholder="5000000" />
          </div>
          <div class="form-group">
            <label>Kategoriya</label>
            <select id="expCategory">
              <option value="marketing">Marketing</option>
              <option value="operations">Operations</option>
              <option value="hosting">Hosting & Tech</option>
              <option value="office">Office & Rent</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div class="form-group">
            <label>Sana</label>
            <input type="date" id="expDate" required value="${new Date().toISOString().slice(0, 10)}" />
          </div>
          <div class="form-group">
            <label>Izoh</label>
            <input type="text" id="expDesc" placeholder="Qo'shimcha ma'lumot" />
          </div>
          <div class="form-group" style="justify-content:flex-end;">
            <button type="submit" class="btn-primary">${escapeHtml(t('btn_add_expense'))}</button>
          </div>
        </form>
      </div>

      <div class="panel-card">
        <div class="panel-head"><h3>Qayd etilgan xarajatlar</h3></div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Nomi</th><th>Kategoriya</th><th>Sana</th><th>Summa</th><th>Turi</th><th>Amal</th></tr>
            </thead>
            <tbody>
              ${
                data.expenses.length
                  ? data.expenses
                      .map(
                        (ex) => `
                  <tr>
                    <td>${escapeHtml(ex.title)}</td>
                    <td>${escapeHtml(ex.category)}</td>
                    <td class="tabular-nums">${escapeHtml(ex.expense_date)}</td>
                    <td class="tabular-nums"><strong>${escapeHtml(formatUZS(ex.amount))}</strong></td>
                    <td>${ex.is_demo ? 'Demo' : 'Live'}</td>
                    <td><button type="button" class="btn-outline-sm" style="color:var(--danger);" data-del-exp="${ex.id}">${escapeHtml(t('btn_delete'))}</button></td>
                  </tr>
                `
                      )
                      .join('')
                  : '<tr><td colspan="6">Ushbu davrda xarajatlar yo\'q</td></tr>'
              }
            </tbody>
          </table>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-head"><h3>Tranzaksiyalar tarixi</h3></div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Ref</th><th>Turi</th><th>Tavsif</th><th>Sana</th><th>Summa</th><th>Manba</th></tr>
            </thead>
            <tbody>
              ${
                data.transactions.length
                  ? data.transactions
                      .map(
                        (tx) => `
                  <tr>
                    <td class="tabular-nums">${escapeHtml(tx.ref_code)}</td>
                    <td class="${tx.tx_type === 'income' ? 'status-text-available' : 'status-text-sold'}">${escapeHtml(tx.tx_type.toUpperCase())}</td>
                    <td>${escapeHtml(tx.title)}</td>
                    <td class="tabular-nums">${escapeHtml(tx.tx_date)}</td>
                    <td class="tabular-nums"><strong>${tx.tx_type === 'income' ? '+' : '-'}${escapeHtml(formatUZS(tx.amount))}</strong></td>
                    <td>${tx.is_demo ? 'Demo' : 'Live'}</td>
                  </tr>
                `
                      )
                      .join('')
                  : '<tr><td colspan="6">Tranzaksiyalar yo\'q</td></tr>'
              }
            </tbody>
          </table>
        </div>
      </div>
    `;

    drawMonthlyComparisonChart(document.getElementById('monthlyBarChart'), data.monthlySeries);
    drawRatioChart(document.getElementById('ratioDonutChart'), m.confirmedRevenue, m.totalExpenses);

    document.getElementById('finApplyBtn').addEventListener('click', () => {
      adminState.finMonth = document.getElementById('finMonthSel').value;
      adminState.finYear = document.getElementById('finYearSel').value;
      adminState.finStartDate = document.getElementById('finStart').value;
      adminState.finEndDate = document.getElementById('finEnd').value;
      renderFinancials();
    });

    document.getElementById('finClearDatesBtn').addEventListener('click', () => {
      adminState.finStartDate = '';
      adminState.finEndDate = '';
      adminState.finMonth = document.getElementById('finMonthSel').value;
      adminState.finYear = document.getElementById('finYearSel').value;
      renderFinancials();
    });

    document.getElementById('addExpenseForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      try {
        await adminFetch('/api/admin/expenses', {
          method: 'POST',
          body: JSON.stringify({
            title: document.getElementById('expTitle').value.trim(),
            amount: Number(document.getElementById('expAmount').value),
            category: document.getElementById('expCategory').value,
            expense_date: document.getElementById('expDate').value,
            description: document.getElementById('expDesc').value.trim()
          })
        });
        showToast('Xarajat saqlandi va sof foyda yangilandi', 'success');
        await renderFinancials();
      } catch (err) {
        showToast(err.message, 'error');
      }
    });

    container.querySelectorAll('[data-del-exp]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try {
          await adminFetch(`/api/admin/expenses/${Number(btn.dataset.delExp)}`, { method: 'DELETE' });
          showToast('Xarajat o\'chirildi', 'info');
          await renderFinancials();
        } catch (err) {
          showToast(err.message, 'error');
        }
      });
    });
  } catch (err) {
    showToast(err.message, 'error');
  }
}

function drawMonthlyComparisonChart(canvas, series) {
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const isDark = adminState.theme === 'dark';
  const textColor = isDark ? '#cbd5e1' : '#475569';
  const gridColor = isDark ? '#1e2d4a' : '#e2e8f0';

  const pad = { top: 28, right: 20, bottom: 38, left: 60 };
  const plotW = w - pad.left - pad.right;
  const plotH = h - pad.top - pad.bottom;

  const maxVal = Math.max(1000000, ...series.flatMap((s) => [s.revenue, s.expenses]));
  ctx.font = '11px JetBrains Mono, monospace';

  for (let i = 0; i <= 4; i++) {
    const y = pad.top + (plotH * i) / 4;
    ctx.strokeStyle = gridColor;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(w - pad.right, y);
    ctx.stroke();

    const valM = Math.round(((maxVal * (4 - i)) / 4) / 1000000);
    ctx.fillStyle = textColor;
    ctx.fillText(`${valM}M`, 8, y + 4);
  }

  const groupW = plotW / Math.max(1, series.length);
  const barW = Math.min(24, groupW * 0.28);

  series.forEach((s, idx) => {
    const cx = pad.left + idx * groupW + groupW / 2;
    const revH = (s.revenue / maxVal) * plotH;
    const expH = (s.expenses / maxVal) * plotH;

    ctx.fillStyle = '#2563eb';
    ctx.fillRect(cx - barW - 3, pad.top + plotH - revH, barW, revH);

    ctx.fillStyle = '#ef4444';
    ctx.fillRect(cx + 3, pad.top + plotH - expH, barW, expH);

    ctx.fillStyle = textColor;
    ctx.textAlign = 'center';
    ctx.fillText(s.month.slice(2), cx, h - 14);
  });

  // Legend
  ctx.textAlign = 'left';
  ctx.fillStyle = '#2563eb';
  ctx.fillRect(pad.left, 8, 12, 10);
  ctx.fillStyle = textColor;
  ctx.fillText('Revenue', pad.left + 18, 17);

  ctx.fillStyle = '#ef4444';
  ctx.fillRect(pad.left + 95, 8, 12, 10);
  ctx.fillStyle = textColor;
  ctx.fillText('Expenses', pad.left + 113, 17);
}

function drawRatioChart(canvas, revenue, expenses) {
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext('2d');
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const isDark = adminState.theme === 'dark';
  const textColor = isDark ? '#f8fafc' : '#0b1528';
  const total = Math.max(1, revenue + expenses);
  const cx = w / 2;
  const cy = h / 2 - 12;
  const r = 74;

  const revAngle = (revenue / total) * Math.PI * 2;
  ctx.lineWidth = 22;

  ctx.beginPath();
  ctx.strokeStyle = '#16a34a';
  ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + revAngle);
  ctx.stroke();

  ctx.beginPath();
  ctx.strokeStyle = '#ef4444';
  ctx.arc(cx, cy, r, -Math.PI / 2 + revAngle, Math.PI * 1.5);
  ctx.stroke();

  ctx.fillStyle = textColor;
  ctx.font = 'bold 14px JetBrains Mono, monospace';
  ctx.textAlign = 'center';
  const revPct = Math.round((revenue / total) * 100);
  ctx.fillText(`${revPct}% Rev`, cx, cy + 5);

  ctx.font = '12px Plus Jakarta Sans, sans-serif';
  ctx.fillStyle = '#16a34a';
  ctx.fillText(`Income: ${Math.round(revenue / 1000000)}M`, cx - 55, h - 18);
  ctx.fillStyle = '#ef4444';
  ctx.fillText(`Expense: ${Math.round(expenses / 1000000)}M`, cx + 55, h - 18);
}

// 5. TELEGRAM LOGS & SUMMARY
async function renderTelegramLogs() {
  const container = document.getElementById('adminContent');
  container.innerHTML = '<div class="skeleton-card" style="height:180px;"></div>';

  try {
    const data = await adminFetch('/api/admin/telegram/logs');
    container.innerHTML = `
      <div class="panel-card">
        <div class="panel-head">
          <div>
            <h2>Telegram Bot Integratsiyasi</h2>
            <p style="margin:4px 0 0;color:var(--text-secondary);font-size:0.88rem;">
              Holat: <strong>${data.configured ? 'Live Bot API Configured' : 'Preview Log Mode (.env da TELEGRAM_BOT_TOKEN sozlanmagan)'}</strong>
            </p>
          </div>
          <button type="button" id="tgSendSummaryBtn" class="btn-primary-sm">${escapeHtml(t('tg_send_summary'))}</button>
        </div>
      </div>

      <div class="panel-card">
        <div class="panel-head"><h3>So'nggi Telegram bildirishnomalari</h3></div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr><th>Voqea</th><th>Rejim</th><th>Yetkazildi</th><th>Xabar matni</th><th>Sana</th></tr>
            </thead>
            <tbody>
              ${
                data.logs.length
                  ? data.logs
                      .map(
                        (l) => `
                  <tr>
                    <td><strong>${escapeHtml(l.event_type)}</strong></td>
                    <td>${escapeHtml(l.mode.toUpperCase())}</td>
                    <td class="${l.delivered ? 'status-text-available' : 'status-text-pending'}">${l.delivered ? 'YES' : 'LOGGED'}</td>
                    <td style="white-space:pre-wrap;min-width:260px;font-family:var(--font-mono);font-size:0.78rem;">${escapeHtml(l.message_text)}</td>
                    <td class="tabular-nums">${escapeHtml(l.created_at)}</td>
                  </tr>
                `
                      )
                      .join('')
                  : '<tr><td colspan="5">Hozircha bildirishnomalar yo\'q</td></tr>'
              }
            </tbody>
          </table>
        </div>
      </div>
    `;

    document.getElementById('tgSendSummaryBtn').addEventListener('click', async () => {
      try {
        const res = await adminFetch('/api/admin/telegram/summary', { method: 'POST' });
        showToast(res.delivered ? 'Telegramga hisobot yuborildi!' : 'Hisobot preview jurnaliga saqlandi', 'success');
        await renderTelegramLogs();
      } catch (err) {
        showToast(err.message, 'error');
      }
    });
  } catch (err) {
    showToast(err.message, 'error');
  }
}

// ============================================================================
// INIT & EVENTS
// ============================================================================
async function initAdmin() {
  applyTheme(adminState.theme);
  applyLanguage(adminState.lang);

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  document.getElementById('adminThemeToggle').addEventListener('click', () => {
    applyTheme(adminState.theme === 'dark' ? 'light' : 'dark');
    if (adminState.token && adminState.section === 'financials') renderFinancials();
  });

  document.getElementById('adminModalClose').addEventListener('click', closeAdminModal);
  document.getElementById('adminModalBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'adminModalBackdrop') closeAdminModal();
  });

  const sidebar = document.getElementById('adminSidebar');
  document.getElementById('sidebarOpenBtn').addEventListener('click', () => sidebar.classList.add('open'));
  document.getElementById('sidebarCloseBtn').addEventListener('click', () => sidebar.classList.remove('open'));

  document.querySelectorAll('.admin-nav-btn[data-section]').forEach((btn) => {
    btn.addEventListener('click', () => {
      sidebar.classList.remove('open');
      loadSection(btn.dataset.section);
    });
  });

  document.getElementById('adminLogoutBtn').addEventListener('click', async () => {
    await adminFetch('/api/admin/auth/logout', { method: 'POST' }).catch(() => {});
    adminState.token = null;
    adminState.admin = null;
    showAuthView();
  });

  try {
    const [meta, status] = await Promise.all([
      fetch('/api/meta').then((r) => r.json()),
      fetch('/api/admin/auth/status').then((r) => r.json())
    ]);
    adminState.regions = meta.regions || [];
    adminState.needsSetup = Boolean(status.needsSetup);
    adminState.envPasscodeActive = Boolean(status.envPasscodeActive);
    if (status.expectedUsername) {
      document.getElementById('adminUsername').value = status.expectedUsername;
    }
  } catch (err) {
    showToast(err.message, 'error');
  }

  showAuthView();

  document.getElementById('adminAuthForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const endpoint = adminState.needsSetup ? '/api/admin/auth/setup' : '/api/admin/auth/login';
    try {
      const payload = {
        username: document.getElementById('adminUsername').value.trim(),
        password: document.getElementById('adminPassword').value,
        full_name: document.getElementById('adminFullName').value.trim()
      };
      const res = await adminFetch(endpoint, { method: 'POST', body: JSON.stringify(payload) });
      adminState.token = res.token;
      adminState.admin = res.admin;
      adminState.needsSetup = false;
      document.getElementById('adminPassword').value = '';
      showWorkspaceView();
    } catch (err) {
      showToast(err.message, 'error');
    }
  });
}

initAdmin();
