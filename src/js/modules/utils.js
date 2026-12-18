// Utilidades compartidas de RedCover Colombia

function goToConfigurator(deviceId) {
  if (!deviceId) return;
  try {
    localStorage.setItem('redcover_selected_device_id', deviceId);
  } catch (e) {}
  window.location.href = 'configuracion.html?id=' + encodeURIComponent(deviceId);
}

function formatCOP(val) {
  return '$' + Math.round(val).toLocaleString('es-CO') + ' COP';
}

function calculate24Installment(val) {
  return '$' + Math.round(val / 24).toLocaleString('es-CO') + ' COP/mes';
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  const toastMsg = document.getElementById('toast-msg');
  if (!toast || !toastMsg) return;
  toastMsg.innerText = msg;
  toast.classList.remove('hidden');
  toast.classList.add('flex', 'toast-enter');
  setTimeout(() => {
    toast.classList.add('hidden');
    toast.classList.remove('flex', 'toast-enter');
  }, 2800);
}

function getDeviceCondition(item) {
  if (!item) return null;
  const raw = String(item.condition || '').trim().toLowerCase();
  if (raw === 'none' || raw === 'ninguna') return null;
  if (raw === 'exhibicion' || raw === 'exhibición') return 'exhibicion';
  if (raw === 'nuevo') return 'nuevo';

  const haystack = `${item.id || ''} ${item.title || ''} ${item.badge || ''} ${item.shortDesc || ''}`.toLowerCase();
  if (/(exhibici[oó]n|vitrina|seminuevo|demo\b)/i.test(haystack)) {
    return 'exhibicion';
  }
  if ((item.category === 'iphone' || item.displayCategory === 'iphone') && /iphone[- ](11|12|13|14)\b/i.test(haystack)) {
    return 'exhibicion';
  }
  return 'nuevo';
}

function renderConditionBadge(item, extraClass = '') {
  const cond = getDeviceCondition(item);
  if (!cond) return '';
  if (cond === 'exhibicion') {
    return `<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-md border border-amber-300/90 text-amber-800 text-[10px] font-bold tracking-wide shadow-sm ${extraClass}"><span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>Exhibición</span>`;
  }
  return `<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/95 backdrop-blur-md border border-emerald-300/90 text-emerald-700 text-[10px] font-bold tracking-wide shadow-sm ${extraClass}"><span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>Nuevo</span>`;
}

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const ADMIN_TOKEN_STORAGE_KEY = 'redcover_admin_jwt';
try { localStorage.removeItem('redcover_admin_pass'); } catch (e) {}

function getAdminToken() {
  try {
    return sessionStorage.getItem(ADMIN_TOKEN_STORAGE_KEY) || '';
  } catch (e) {
    return '';
  }
}

function setAdminToken(token) {
  try {
    if (token) sessionStorage.setItem(ADMIN_TOKEN_STORAGE_KEY, token);
    else sessionStorage.removeItem(ADMIN_TOKEN_STORAGE_KEY);
  } catch (e) {}
}

function clearAdminToken() {
  setAdminToken('');
}

function getAdminAuthHeaders(extra = {}) {
  const token = getAdminToken();
  return token ? { ...extra, Authorization: `Bearer ${token}` } : { ...extra };
}

async function loginAdminWithServer(password) {
  const res = await fetch('/api/auth/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ password })
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.token) {
    throw new Error(data.error || 'Contraseña incorrecta');
  }
  setAdminToken(data.token);
  return data.token;
}

async function verifyAdminSession() {
  const token = getAdminToken();
  if (!token) return false;
  try {
    const res = await fetch('/api/auth/verify', {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store'
    });
    if (!res.ok) {
      clearAdminToken();
      return false;
    }
    return true;
  } catch (e) {
    return false;
  }
}

const RETOMA_LIST_VERSION = '2026-12-v2';

const DEFAULT_RETOMA_DEVICES = [
  { name: 'iPhone 17 Pro Max (256 GB)', value: 3200000 },
  { name: 'iPhone 17 Pro (256 GB)', value: 3000000 },
  { name: 'iPhone 17 Air (256 GB) ($2.100.000 - $2.200.000)', value: 2200000 },
  { name: 'iPhone 16 Pro Max (512 GB)', value: 2500000 },
  { name: 'iPhone 16 Pro Max (256 GB)', value: 2300000 },
  { name: 'iPhone 16 Pro (256 GB)', value: 2100000 },
  { name: 'iPhone 16 Pro (128 GB)', value: 2000000 },
  { name: 'iPhone 16 (128 GB)', value: 1600000 },
  { name: 'iPhone 16e (128 GB)', value: 1200000 },
  { name: 'iPhone 15 Pro Max (512 GB)', value: 2200000 },
  { name: 'iPhone 15 Pro Max (256 GB)', value: 2000000 },
  { name: 'iPhone 15 Pro (256 GB)', value: 1500000 },
  { name: 'iPhone 15 Pro (128 GB)', value: 1400000 },
  { name: 'iPhone 15 (128 GB)', value: 1000000 },
  { name: 'iPhone 14 Pro Max (256 GB)', value: 1500000 },
  { name: 'iPhone 14 Pro Max (128 GB)', value: 1400000 },
  { name: 'iPhone 14 Pro (256 GB)', value: 1300000 },
  { name: 'iPhone 14 Pro (128 GB)', value: 1200000 },
  { name: 'iPhone 14 Plus (128 GB)', value: 900000 },
  { name: 'iPhone 14 (128 GB)', value: 600000 },
  { name: 'iPhone 13 Pro Max (256 GB)', value: 1300000 },
  { name: 'iPhone 13 Pro Max (128 GB)', value: 1200000 },
  { name: 'iPhone 13 Pro (256 GB)', value: 1100000 },
  { name: 'iPhone 13 Pro (128 GB)', value: 1000000 },
  { name: 'iPhone 13 (128 GB)', value: 500000 },
  { name: 'iPhone 12 Pro Max (256 GB)', value: 900000 },
  { name: 'iPhone 12 Pro Max (128 GB)', value: 800000 },
  { name: 'iPhone 12 Pro (256 GB)', value: 700000 },
  { name: 'iPhone 12 Pro (128 GB)', value: 600000 },
  { name: 'iPhone 12 (128 GB)', value: 500000 },
  { name: 'iPhone 12 (64 GB)', value: 400000 },
  { name: 'iPhone 11 Pro Max (256 GB)', value: 650000 },
  { name: 'iPhone 11 Pro Max (64 GB)', value: 500000 },
  { name: 'iPhone 11 Pro (256 GB)', value: 400000 },
  { name: 'iPhone 11 Pro (64 GB)', value: 300000 },
  { name: 'iPhone 11 (128 GB)', value: 300000 },
  { name: 'iPhone 11 (64 GB)', value: 200000 },
  { name: 'Samsung Galaxy S26 Ultra (512 GB)', value: 2900000 },
  { name: 'Samsung Galaxy S26 Ultra (256 GB)', value: 2700000 },
  { name: 'Samsung Galaxy S25 Ultra (512 GB)', value: 2300000 },
  { name: 'Samsung Galaxy S25 Ultra (256 GB)', value: 2100000 },
  { name: 'Samsung Galaxy S24 Ultra (256 GB)', value: 1500000 }
];

function calculateRetomaValue(baseValue, batteryDeduction = 0, conditionFactor = 1.0) {
  const base = Number(baseValue) || 0;
  if (base <= 0) return 0;
  const deduction = Math.max(0, Number(batteryDeduction) || 0);
  const factor = Number(conditionFactor) || 1.0;
  return Math.max(0, Math.round(base * factor) - deduction);
}
