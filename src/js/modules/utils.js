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

const RETOMA_LIST_VERSION = '2026-12-v3';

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

const OFFICIAL_WA_NUMBER = '573118332776';
const OFFICIAL_WA_DISPLAY = '+57 311 833 2776';
const OFFICIAL_TIKTOK_URL = 'https://www.tiktok.com/@redcover_1?_r=1&_t=ZS-9CL4IRgVkAc';
const OFFICIAL_INSTAGRAM_URL = 'https://www.instagram.com/redcover_1?hvrq=MWhmODc5OHg3cXV3MQ%3D%3D&utm_source=qr';

function getActiveWhatsappNumber() {
  if (typeof cmsData !== 'undefined' && cmsData && cmsData.whatsappNumber && cmsData.whatsappNumber !== '573001234567') {
    return cmsData.whatsappNumber;
  }
  return OFFICIAL_WA_NUMBER;
}

function openOfficialWhatsApp(encodedMsg = 'Bienvenido%20a%20REDCOVER') {
  const phone = getActiveWhatsappNumber();
  window.open(`https://wa.me/${phone}?text=${encodedMsg}`, '_blank');
}

function normalizeCartItem(item) {
  if (!item || typeof item !== 'object') return null;
  const label = String(item.title || item.name || 'Producto RedCover');
  const count = Math.max(1, parseInt(item.qty ?? item.quantity, 10) || 1);
  return {
    id: item.id || null,
    title: label,
    name: label,
    price: Number(item.price) || 0,
    qty: count,
    quantity: count,
    img: item.img || 'assets/img/iphone-pro.png',
    color: item.color || undefined,
    capacity: item.capacity || undefined
  };
}

function readUnifiedCart() {
  try {
    const raw = JSON.parse(localStorage.getItem('redcover_cart') || '[]');
    if (!Array.isArray(raw)) return [];
    return raw.map(normalizeCartItem).filter(Boolean);
  } catch (e) {
    return [];
  }
}

function writeUnifiedCart(items) {
  try {
    const normalized = Array.isArray(items) ? items.map(normalizeCartItem).filter(Boolean) : [];
    localStorage.setItem('redcover_cart', JSON.stringify(normalized));
    return normalized;
  } catch (e) {
    return [];
  }
}

function migrateLegacyCMSData(data) {
  if (!data || typeof data !== 'object') return data;
  if (!data.whatsappNumber || data.whatsappNumber === '573001234567') {
    data.whatsappNumber = OFFICIAL_WA_NUMBER;
  }
  if (Array.isArray(data.stores)) {
    data.stores = data.stores.map(store => {
      if (!store || typeof store !== 'object') return store;
      if (!store.phone || store.phone === '+57 300 123 4567' || store.phone === '+57 300 000 0000') {
        return { ...store, phone: OFFICIAL_WA_DISPLAY };
      }
      return store;
    });
  }
  if (typeof data.topbarText === 'string' && data.topbarText.includes('Envío Asegurado Gratis')) {
    data.topbarText = data.topbarText.replace(
      'Envío Asegurado Gratis',
      'Retiro en tienda (Locales 136 y 197) + envío coordinado por WhatsApp'
    );
  }
  if (data.offersHeader && data.offersHeader.stockAlert === 'Unidades Limitadas con Envío Hoy') {
    data.offersHeader.stockAlert = 'Retiro o Envío WhatsApp';
  }
  if (Array.isArray(data.offers)) {
    data.offers = data.offers.map(off => {
      if (off && off.topTag === 'Envío Gratis Hoy') {
        return { ...off, topTag: 'Retiro o Envío WhatsApp' };
      }
      return off;
    });
  }
  if (Array.isArray(data.faqs)) {
    data.faqs = data.faqs.map(faq => {
      if (faq && faq.id === 'faq-envios' && typeof faq.answer === 'string' && (faq.answer.includes('póliza blindada') || faq.answer.includes('envíos asegurados'))) {
        return {
          ...faq,
          question: '¿Cómo funciona la entrega y los envíos en RedCover?',
          answer: 'Ofrecemos retiro en tienda en nuestras sedes de San Andresito de la 38 — C.C. Caribe, Locales 136 y 197 (Lun a Sáb 9:30 AM - 7:30 PM | Dom y Festivos 10:00 AM - 5:00 PM) + envío coordinado directamente por WhatsApp (+57 311 833 2776) a Bogotá y toda Colombia.'
        };
      }
      if (faq && faq.id === 'faq-canje' && typeof faq.answer === 'string' && faq.answer.includes('batería para cambio')) {
        return {
          ...faq,
          answer: 'Cotizas tu iPhone (11 al 17) o Samsung Galaxy (S24 al S26 Ultra) como guía de precios máximos (hasta $3.200.000 COP). Recibimos equipos sin avisos del sistema, sin daños en su carcasa ni pantalla rota; si la batería está por debajo del 84% baja $100.000 COP. Un asesor revisará tu equipo y te dará el valor real al recibirlo, con borrado seguro frente a ti.'
        };
      }
      return faq;
    });
  }
  if (data.canjeConfig && typeof data.canjeConfig.desc === 'string' && data.canjeConfig.desc.includes('batería para cambio')) {
    data.canjeConfig.desc = 'Guía de precios máximos de retoma. No se reciben equipos con avisos, daños en su carcasa ni pantalla rota (si la batería está por debajo del 84% baja $100.000 COP). Un asesor te dará el valor real al recibirlo.';
  }
  if (Array.isArray(data.deviceCategories)) {
    const requiredCats = [
      { id: 'samsung', name: 'Samsung Galaxy', shortName: 'Samsung', subtitle: 'Serie S26 y Serie S25', icon: 'phone_android' },
      { id: 'gafas', name: 'Gafas Ray-Ban', shortName: 'Gafas Ray-Ban', subtitle: 'Wayfarer, Skyler y Headliner', icon: 'eyeglasses' }
    ];
    requiredCats.forEach(cat => {
      if (!data.deviceCategories.some(c => c && c.id === cat.id)) {
        data.deviceCategories.push(cat);
      }
    });
  }
  return data;
}

function goToProduct(productId) {
  if (!productId) return;
  if (typeof closeMegaMenu === 'function') closeMegaMenu();
  try {
    localStorage.setItem('redcover_selected_device_id', productId);
  } catch (e) {}
  if (typeof switchConfiguredProduct === 'function') {
    switchConfiguredProduct(productId);
    return;
  }
  window.location.href = `configuracion.html?id=${encodeURIComponent(productId)}`;
}

function goToAccessorySection(catId = 'all', searchTerm = '') {
  if (typeof closeMegaMenu === 'function') closeMegaMenu();
  const accSection = document.getElementById('accesorios');
  const accGrid = document.getElementById('accessories-grid');
  if (typeof renderCMSAccessories === 'function' && accSection && accGrid) {
    renderCMSAccessories(catId || 'all');
    accSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    return;
  }
  const params = new URLSearchParams();
  params.set('cat', 'accesorios');
  if (searchTerm) params.set('q', searchTerm);
  window.location.href = `catalogo.html?${params.toString()}`;
}

function navigateTopMenuCategory(menuKey) {
  if (!menuKey) return;
  if (typeof closeMegaMenu === 'function') closeMegaMenu();
  if (menuKey === 'canje') {
    window.location.href = 'plan-canje.html';
    return;
  }
  if (menuKey === 'accesorios') {
    goToAccessorySection('all');
    return;
  }
  if (menuKey === 'tiendas') {
    const tiendasSec = document.getElementById('tiendas');
    if (tiendasSec) {
      tiendasSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      window.location.href = 'index.html#tiendas';
    }
    return;
  }
  if (typeof filterAndScroll === 'function' && document.getElementById('catalogo-dispositivos')) {
    filterAndScroll(menuKey);
    return;
  }
  window.location.href = `catalogo.html?cat=${encodeURIComponent(menuKey)}`;
}
