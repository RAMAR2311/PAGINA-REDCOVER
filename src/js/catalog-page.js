// =========================================================================
// CATALOGO.HTML — LÓGICA DE FILTRADO AVANZADO, SIDEBAR Y PRODUCTOS REDCOVER
// =========================================================================

(function() {
  // 1. Cargar Estado de Datos y Carrito (priorizar caché sincronizada del servidor sobre valores de fábrica)
  let cms = null;
  try {
    const raw = localStorage.getItem('redcover_cms_state_v9') || localStorage.getItem('redcover_cms_data');
    if (raw) cms = JSON.parse(raw);
  } catch (e) {}

  const cmsInner = (cms && cms.cmsData) ? cms.cmsData : (cms || {});
  const hasCachedDevices = !!(cms && Array.isArray(cms.devices) && cms.devices.length > 0);

  // Dispositivos oficiales actualizados (preferir siempre lo guardado en caché/servidor antes que src/data/catalog.js)
  let devices = hasCachedDevices
    ? cms.devices
    : ((typeof allCatalogDevices !== 'undefined' && Array.isArray(allCatalogDevices) && allCatalogDevices.length > 0) ? allCatalogDevices : []);

  // Accesorios (12 items oficiales)
  let accessories = (cmsInner && Array.isArray(cmsInner.accessories) && cmsInner.accessories.length > 0)
    ? cmsInner.accessories
    : (typeof allCatalogAccessories !== 'undefined' && Array.isArray(allCatalogAccessories) && allCatalogAccessories.length > 0
        ? allCatalogAccessories
        : []);

  // Promociones y Combos Oficiales (6 combos oficiales)
  let offers = (cmsInner && Array.isArray(cmsInner.offers) && cmsInner.offers.length > 0)
    ? cmsInner.offers
    : (typeof allCatalogOffers !== 'undefined' && Array.isArray(allCatalogOffers) && allCatalogOffers.length > 0
        ? allCatalogOffers
        : []);

  // Unificar catálogo completo con etiquetas de tipo y prioridades
  let masterList = [];

  function rebuildMasterList() {
    masterList = [
      // 1. Dispositivos oficiales (Prioridad 1 — aparecen primero en "Todas")
      ...devices.map(d => ({
        ...d,
        itemType: 'device',
        displayCategory: d.category || 'iphone',
        badge: d.badge || 'RedCover Colombia',
        cleanPrice: Number(d.price) || 0,
        priority: 1
      })),
      // 2. Accesorios oficiales (Prioridad 2)
      ...accessories.map(a => ({
        ...a,
        itemType: 'accessory',
        displayCategory: 'accesorios',
        badge: a.badge || 'Accesorio Original',
        shortDesc: a.desc || a.compat || 'Accesorio 100% original con garantía de 1 año en RedCover.',
        cleanPrice: Number(a.price) || 0,
        priority: 2
      })),
      // 3. Promociones y Combos (Prioridad 3 — salen de últimas en la vista general, pero filtrables arriba en el sidebar)
      ...offers.map(o => ({
        ...o,
        itemType: 'offer',
        displayCategory: 'promociones',
        badge: o.discountBadge || '🔥 OFERTA REDCOVER',
        shortDesc: o.desc || 'Combo especial con descuento directo, garantía oficial y financiación a 24 cuotas.',
        cleanPrice: Number(o.price) || 0,
        oldPrice: Number(o.oldPrice) || (Number(o.price) * 1.2),
        priority: 3
      }))
    ];
  }

  rebuildMasterList();

  // Sincronización remota desde PostgreSQL para garantizar datos frescos sin sobrescribir otras secciones del CMS
  async function syncFromRemote(alreadyRendered = false) {
    const prevSnapshot = JSON.stringify({ devices, accessories, offers });
    try {
      let data = null;
      if (window.__redcoverCatalogPromise) {
        const p = window.__redcoverCatalogPromise;
        window.__redcoverCatalogPromise = null;
        data = await Promise.race([
          p,
          new Promise(resolve => setTimeout(() => resolve('__TIMEOUT__'), 1200))
        ]);
        if (data === '__TIMEOUT__') {
          if (!alreadyRendered) {
            updateCategoryCounts();
            renderCatalog();
            alreadyRendered = true;
          }
          data = await p;
        }
      } else {
        const res = await fetch('/api/catalog', { cache: 'no-store' });
        if (res.ok) data = await res.json();
      }

      if (data) {
        const navWaBtn = document.getElementById('nav-wa-btn');
        if (navWaBtn) {
          const remoteWa = (data.cmsData && data.cmsData.whatsappNumber && data.cmsData.whatsappNumber !== '573001234567')
            ? data.cmsData.whatsappNumber
            : OFFICIAL_WA_NUMBER;
          navWaBtn.href = `https://wa.me/${remoteWa}?text=${encodeURIComponent('Bienvenido a REDCOVER')}`;
        }
        let changed = false;
        if (data.exists && Array.isArray(data.devices) && data.devices.length > 0) {
          devices = data.devices;
          changed = true;
        }
        if (data.cmsData && Array.isArray(data.cmsData.accessories) && data.cmsData.accessories.length > 0) {
          accessories = data.cmsData.accessories;
          changed = true;
        }
        if (data.cmsData && Array.isArray(data.cmsData.offers) && data.cmsData.offers.length > 0) {
          offers = data.cmsData.offers;
          changed = true;
        }
        if (changed) {
          try {
            const fullCmsData = data.cmsData ? { ...cmsInner, ...data.cmsData, accessories, offers } : { ...cmsInner, accessories, offers };
            localStorage.setItem('redcover_cms_state_v9', JSON.stringify({ devices, cmsData: fullCmsData }));
          } catch(e) {}
          const nextSnapshot = JSON.stringify({ devices, accessories, offers });
          if (!alreadyRendered || nextSnapshot !== prevSnapshot) {
            rebuildMasterList();
            updateCategoryCounts();
            renderCatalog();
            return;
          }
        }
      }
    } catch(err) {
      console.log('Modo local catálogo activo');
    }

    if (!alreadyRendered) {
      updateCategoryCounts();
      renderCatalog();
    }
  }

  // Carrito de compras (unificado con index.html y configuracion.html)
  let cart = typeof readUnifiedCart === 'function' ? readUnifiedCart() : JSON.parse(localStorage.getItem('redcover_cart') || '[]');
  function updateCartCounter() {
    const badge = document.getElementById('cart-counter-badge');
    if (badge) {
      const totalCount = cart.reduce((acc, item) => acc + (Number(item.qty ?? item.quantity) || 1), 0);
      badge.innerText = totalCount;
    }
  }
  updateCartCounter();

  // Toast
  function showToast(msg) {
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-message');
    if (!toast || !toastMsg) return;
    toastMsg.innerText = msg;
    toast.classList.remove('translate-y-20', 'opacity-0');
    setTimeout(() => {
      toast.classList.add('translate-y-20', 'opacity-0');
    }, 2800);
  }

  function formatCOP(val) {
    return '$' + Math.round(val).toLocaleString('es-CO') + ' COP';
  }

  function calculate24(val) {
    return '$' + Math.round(val / 24).toLocaleString('es-CO') + ' COP';
  }

  // 2. Parámetros de URL Iniciales
  const urlParams = new URLSearchParams(window.location.search);
  let activeType = 'all'; // 'all' | 'devices' | 'accessories'
  let activeCategory = 'all';
  let activeCondition = 'all'; // 'all' | 'nuevo' | 'exhibicion'
  let searchQuery = '';
  let activeSort = 'featured';
  let currentPage = 1;
  const ITEMS_PER_PAGE = 12;

  const urlType = urlParams.get('tipo');
  if (urlType === 'equipos') {
    activeType = 'devices';
  } else if (urlType === 'accesorios') {
    activeType = 'accessories';
    activeCategory = 'accesorios';
  } else {
    // Si viene de 'productos' o sin parámetro, mostrar todo el catálogo (Todos)
    activeType = 'all';
  }

  const urlCat = urlParams.get('cat') || urlParams.get('categoria');
  if (urlCat) {
    activeCategory = urlCat.toLowerCase();
    if (activeCategory === 'accesorios') {
      activeType = 'accessories';
    } else if (activeCategory === 'promociones') {
      activeType = 'all';
    } else if (activeCategory !== 'all') {
      activeType = 'devices';
    }
  }

  const urlCond = (urlParams.get('condicion') || urlParams.get('estado') || '').toLowerCase();
  if (urlCond === 'nuevo' || urlCond === 'exhibicion') {
    activeCondition = urlCond;
    activeType = 'devices';
  }

  const urlQuery = urlParams.get('q');
  if (urlQuery) searchQuery = urlQuery;

  // 3. Elementos del DOM
  const grid = document.getElementById('catalog-products-grid');
  const noResults = document.getElementById('no-results-box');
  const resultsCountText = document.getElementById('results-count-text');
  const activeChipsContainer = document.getElementById('active-filter-chips');
  const paginationContainer = document.getElementById('catalog-pagination');
  const topSearch = document.getElementById('top-search-input');
  const sidebarSearch = document.getElementById('sidebar-search-input');
  const sortSelect = document.getElementById('sort-select');
  const typeBtns = document.querySelectorAll('.type-filter-btn');
  const condBtns = document.querySelectorAll('.cond-filter-btn');
  const condLabel = document.getElementById('active-condition-label');
  const catBtns = document.querySelectorAll('.cat-filter-btn');
  const catLabel = document.getElementById('active-category-label');
  const clearBtn = document.getElementById('btn-clear-filters');
  const mobileToggle = document.getElementById('mobile-filter-toggle');
  const sidebar = document.getElementById('catalog-sidebar');

  if (topSearch && searchQuery) topSearch.value = searchQuery;
  if (sidebarSearch && searchQuery) sidebarSearch.value = searchQuery;

  // Sincronizar visualmente botones de filtro
  function syncFilterUI() {
    // Tipo de Producto (Todos / Equipos / Accesorios)
    typeBtns.forEach(b => {
      const isMatch = b.getAttribute('data-type') === activeType;
      b.classList.toggle('active', isMatch);
      b.classList.toggle('bg-white', isMatch);
      b.classList.toggle('text-gray-900', isMatch);
      b.classList.toggle('shadow-2xs', isMatch);
      b.classList.toggle('font-bold', isMatch);
      b.classList.toggle('text-gray-600', !isMatch);
      b.classList.toggle('font-medium', !isMatch);
    });

    // Categoría
    catBtns.forEach(b => {
      const cat = b.getAttribute('data-cat');
      const isMatch = cat === activeCategory;
      const isPromo = cat === 'promociones';

      if (isMatch) {
        b.classList.add('active', 'bg-red-50', 'text-primary', 'font-bold');
        b.classList.remove('text-gray-700', 'font-medium');
      } else {
        b.classList.remove('active', 'bg-red-50', 'text-primary', 'font-bold');
        if (!isPromo) {
          b.classList.add('text-gray-700', 'font-medium');
        }
      }
    });

    if (catLabel) {
      if (activeCategory === 'promociones') catLabel.innerText = '🔥 PROMOCIONES';
      else if (activeCategory === 'all') catLabel.innerText = 'TODAS';
      else catLabel.innerText = activeCategory.toUpperCase();
    }

    // Condición / Estado del Equipo
    condBtns.forEach(b => {
      const isMatch = b.getAttribute('data-cond') === activeCondition;
      b.classList.toggle('active', isMatch);
      b.classList.toggle('bg-white', isMatch);
      b.classList.toggle('text-gray-900', isMatch);
      b.classList.toggle('shadow-2xs', isMatch);
      b.classList.toggle('font-bold', isMatch);
      b.classList.toggle('text-gray-600', !isMatch);
      b.classList.toggle('font-medium', !isMatch);
    });
    if (condLabel) {
      if (activeCondition === 'nuevo') condLabel.innerText = 'NUEVO';
      else if (activeCondition === 'exhibicion') condLabel.innerText = 'EXHIBICIÓN';
      else condLabel.innerText = 'TODOS';
    }
  }

  // Actualizar contadores de categorías en el sidebar
  function updateCategoryCounts() {
    const counts = { all: masterList.length };
    let nuevoCount = 0;
    let exhibicionCount = 0;

    masterList.forEach(item => {
      const c = item.displayCategory;
      counts[c] = (counts[c] || 0) + 1;
      if (item.itemType === 'device' && typeof getDeviceCondition === 'function') {
        const cond = getDeviceCondition(item);
        if (cond === 'nuevo') nuevoCount += 1;
        else if (cond === 'exhibicion') exhibicionCount += 1;
      }
    });

    ['all', 'promociones', 'iphone', 'mac', 'ipad', 'watch', 'airpods', 'samsung', 'gafas', 'accesorios'].forEach(key => {
      const badge = document.getElementById(`count-${key}`);
      if (badge) badge.innerText = counts[key] || 0;
    });

    const nEl = document.getElementById('cond-count-nuevo');
    const eEl = document.getElementById('cond-count-exhibicion');
    if (nEl) nEl.innerText = nuevoCount;
    if (eEl) eEl.innerText = exhibicionCount;
  }
  updateCategoryCounts();
  syncFilterUI();

  // 4. Filtrado y Ordenamiento
  function getFilteredItems() {
    return masterList.filter(item => {
      // 1. Filtro de Categoría específico
      if (activeCategory === 'promociones') {
        if (item.itemType !== 'offer') return false;
      } else if (activeCategory === 'accesorios') {
        if (item.itemType !== 'accessory') return false;
      } else if (activeCategory !== 'all') {
        // En categorías de equipos específicos (iphone, mac, ipad, watch, airpods, samsung, gafas)
        if (item.displayCategory !== activeCategory) return false;
      } else {
        // activeCategory === 'all': Respetar pestañas Todos / Equipos / Accesorios
        if (activeType === 'devices' && item.itemType !== 'device') return false;
        if (activeType === 'accessories' && item.itemType !== 'accessory') return false;
      }

      // 1.5 Filtro de Condición (Nuevo / Exhibición)
      if (activeCondition !== 'all') {
        if (item.itemType !== 'device' || typeof getDeviceCondition !== 'function') return false;
        if (getDeviceCondition(item) !== activeCondition) return false;
      }

      // 2. Filtro de Búsqueda
      if (searchQuery.trim() !== '') {
        const q = searchQuery.toLowerCase();
        const t = (item.title || '').toLowerCase();
        const d = (item.shortDesc || item.desc || '').toLowerCase();
        const b = (item.badge || '').toLowerCase();
        if (!t.includes(q) && !d.includes(q) && !b.includes(q)) return false;
      }

      return true;
    }).sort((a, b) => {
      if (activeSort === 'price-asc') return a.cleanPrice - b.cleanPrice;
      if (activeSort === 'price-desc') return b.cleanPrice - a.cleanPrice;
      if (activeSort === 'name-asc') return (a.title || '').localeCompare(b.title || '');
      // 'featured': equipos primero (priority 1), luego accesorios (priority 2), luego promociones al final (priority 3)
      return (a.priority || 1) - (b.priority || 1);
    });
  }

  // 5. Renderizar Grilla de Productos
  function renderCatalog() {
    const items = getFilteredItems();
    const total = items.length;

    // Actualizar texto de conteo
    if (resultsCountText) {
      resultsCountText.innerText = `Mostrando ${total} producto${total === 1 ? '' : 's'}`;
    }

    // Actualizar Chips Activos
    if (activeChipsContainer) {
      let chipsHtml = '';
      if (activeType !== 'all') {
        const typeLabel = activeType === 'devices' ? 'Solo Equipos' : 'Solo Accesorios';
        chipsHtml += `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-red-50 text-primary text-[10px] font-bold border border-red-200">${typeLabel} <button onclick="resetTypeFilter()" class="hover:text-black">×</button></span>`;
      }
      if (activeCondition !== 'all') {
        const condChipLabel = activeCondition === 'nuevo' ? 'Nuevo' : 'Exhibición';
        chipsHtml += `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full ${activeCondition === 'nuevo' ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-amber-50 text-amber-800 border-amber-200'} text-[10px] font-bold border">${condChipLabel} <button onclick="resetConditionFilter()" class="hover:text-black">×</button></span>`;
      }
      if (activeCategory !== 'all') {
        const catBadgeText = activeCategory === 'promociones' ? '🔥 PROMOCIONES' : activeCategory.toUpperCase();
        chipsHtml += `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-800 text-[10px] font-bold border border-gray-200">${catBadgeText} <button onclick="resetCatFilter()" class="hover:text-black">×</button></span>`;
      }
      if (searchQuery) {
        chipsHtml += `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-zinc-900 text-white text-[10px] font-bold">"${searchQuery}" <button onclick="resetSearchFilter()" class="hover:text-red-400">×</button></span>`;
      }
      activeChipsContainer.innerHTML = chipsHtml;
    }

    if (total === 0) {
      if (grid) grid.innerHTML = '';
      if (noResults) noResults.classList.remove('hidden');
      if (paginationContainer) paginationContainer.innerHTML = '';
      return;
    }

    if (noResults) noResults.classList.add('hidden');

    // Paginación
    const totalPages = Math.ceil(total / ITEMS_PER_PAGE);
    if (currentPage > totalPages) currentPage = totalPages;
    if (currentPage < 1) currentPage = 1;

    const start = (currentPage - 1) * ITEMS_PER_PAGE;
    const paginated = items.slice(start, start + ITEMS_PER_PAGE);

    if (grid) {
      grid.innerHTML = paginated.map(item => {
        const isDevice = item.itemType === 'device';
        const isOffer = item.itemType === 'offer';
        return `
          <div class="rounded-3xl bg-white p-5 flex flex-col justify-between group border ${isOffer ? 'border-red-400/80 ring-2 ring-red-500/20 shadow-red-500/10' : 'border-gray-200'} hover:border-primary/50 transition-all shadow-xs hover:shadow-xl hover:-translate-y-1 relative">
            <div>
              <!-- Imagen del Producto / Accesorio / Promoción -->
              <div class="relative h-48 rounded-2xl overflow-hidden bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 mb-4 flex items-center justify-center cursor-pointer" onclick="viewItemDetail('${item.id}')">
                ${isDevice && typeof renderConditionBadge === 'function' ? `<div class="absolute top-2.5 left-2.5 z-10 pointer-events-none">${renderConditionBadge(item)}</div>` : ''}
                <img loading="lazy" decoding="async" class="w-full h-full object-contain p-2 group-hover:scale-105 transition-transform duration-500" alt="${item.title}" src="${item.img}">
              </div>

              <!-- Metadatos de Garantía y Stock -->
              <div class="flex items-center justify-between text-[10px] font-mono text-gray-500 uppercase font-semibold">
                <span>${isOffer ? (item.stockLeftText || 'Unidades Limitadas') : 'Garantía Oficial 1 Año'}</span>
                <span class="${isOffer ? 'text-red-600 font-extrabold' : 'text-emerald-600 font-bold'}">● ${isOffer ? 'Oferta Activa' : 'En Stock'}</span>
              </div>

              <!-- Título y Descripción -->
              <h3 class="text-base font-black text-gray-900 mt-1 leading-snug cursor-pointer hover:text-primary transition-colors line-clamp-1" onclick="viewItemDetail('${item.id}')" title="${item.title}">
                ${item.title}
              </h3>
              <p class="text-xs text-gray-500 mt-1 line-clamp-2 leading-relaxed">
                ${item.shortDesc || item.desc || ''}
              </p>
            </div>

            <!-- Precios y Acciones -->
            <div class="mt-4 pt-3.5 border-t border-gray-100 space-y-2.5">
              <div>
                <div class="flex items-baseline justify-between">
                  <span class="text-[11px] text-gray-400 font-medium">Precio contado:</span>
                  <div class="text-right">
                    ${item.oldPrice ? `<span class="text-[11px] text-gray-400 line-through mr-1.5 font-medium">${formatCOP(item.oldPrice)}</span>` : ''}
                    <span class="text-base font-black ${isOffer ? 'text-red-600' : 'text-gray-900'}">${formatCOP(item.cleanPrice)}</span>
                  </div>
                </div>
              </div>

              ${isDevice ? `
                <a href="configuracion.html?id=${item.id}" onclick="localStorage.setItem('redcover_selected_device_id', '${item.id}')" class="w-full py-2.5 px-3 rounded-xl crimson-btn text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm hover:shadow-md">
                  <span class="material-symbols-outlined text-sm">tune</span> Configurar y Elegir
                </a>
              ` : `
                <button type="button" onclick="addAccessoryToCart('${item.id}')" class="w-full py-2.5 px-3 rounded-xl crimson-btn text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-sm hover:shadow-md">
                  <span class="material-symbols-outlined text-sm">shopping_bag</span> ${isOffer ? 'Comprar Combo' : 'Agregar a Mi Bolsa'}
                </button>
              `}

              <button type="button" onclick="chatWhatsAppItem('${encodeURIComponent(item.title)}', ${item.cleanPrice})" class="w-full py-2 px-3 rounded-xl bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white border border-emerald-200 text-[11px] font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer">
                <span class="material-symbols-outlined text-sm">chat</span> Financiación WhatsApp
              </button>
            </div>
          </div>
        `;
      }).join('');
    }

    // Renderizar Paginación
    if (paginationContainer) {
      if (totalPages <= 1) {
        paginationContainer.innerHTML = '';
      } else {
        paginationContainer.innerHTML = `
          <div class="text-xs text-gray-500 font-medium">
            Página <span class="font-bold text-gray-900">${currentPage}</span> de <span class="font-bold text-gray-900">${totalPages}</span>
          </div>
          <div class="flex items-center gap-1.5">
            <button type="button" onclick="goToCatalogPage(${currentPage - 1})" class="p-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 ${currentPage === 1 ? 'opacity-40 pointer-events-none' : ''}">
              <span class="material-symbols-outlined text-sm">chevron_left</span>
            </button>
            ${Array.from({ length: totalPages }, (_, i) => i + 1).map(p => `
              <button type="button" onclick="goToCatalogPage(${p})" class="w-8 h-8 rounded-xl text-xs font-extrabold ${p === currentPage ? 'bg-primary text-white shadow-sm' : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'}">
                ${p}
              </button>
            `).join('')}
            <button type="button" onclick="goToCatalogPage(${currentPage + 1})" class="p-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-700 ${currentPage === totalPages ? 'opacity-40 pointer-events-none' : ''}">
              <span class="material-symbols-outlined text-sm">chevron_right</span>
            </button>
          </div>
        `;
      }
    }
  }

  // 6. Manejo de Eventos de Filtro
  // Filtro de tipo
  typeBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeType = btn.getAttribute('data-type');
      if (activeType === 'all') {
        if (activeCategory === 'accesorios') activeCategory = 'all';
      } else if (activeType === 'devices') {
        if (activeCategory === 'promociones' || activeCategory === 'accesorios') {
          activeCategory = 'all';
        }
      } else if (activeType === 'accessories') {
        activeCategory = 'accesorios';
        activeCondition = 'all';
      }
      currentPage = 1;
      syncFilterUI();
      renderCatalog();
    });
  });

  // Filtro de Condición (Nuevo / Exhibición)
  condBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeCondition = btn.getAttribute('data-cond') || 'all';
      if (activeCondition !== 'all') {
        if (activeType === 'accessories') {
          activeType = 'devices';
          activeCategory = 'all';
        } else if (activeCategory === 'promociones' || activeCategory === 'accesorios') {
          activeType = 'devices';
          activeCategory = 'all';
        }
      }
      currentPage = 1;
      syncFilterUI();
      renderCatalog();
    });
  });

  // Filtro de Categoría
  catBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.getAttribute('data-cat');
      if (activeCategory === 'promociones') {
        activeType = 'all';
        activeCondition = 'all';
      } else if (activeCategory === 'accesorios') {
        activeType = 'accessories';
        activeCondition = 'all';
      } else if (activeCategory === 'all') {
        activeType = 'all';
      } else {
        activeType = 'devices';
      }
      currentPage = 1;
      syncFilterUI();
      renderCatalog();
    });
  });

  // Buscadores
  const handleSearch = (val) => {
    searchQuery = val;
    currentPage = 1;
    renderCatalog();
  };

  if (topSearch) topSearch.addEventListener('input', (e) => {
    if (sidebarSearch) sidebarSearch.value = e.target.value;
    handleSearch(e.target.value);
  });
  if (sidebarSearch) sidebarSearch.addEventListener('input', (e) => {
    if (topSearch) topSearch.value = e.target.value;
    handleSearch(e.target.value);
  });

  // Ordenamiento
  if (sortSelect) sortSelect.addEventListener('change', (e) => {
    activeSort = e.target.value;
    renderCatalog();
  });

  // Limpiar filtros (Restablece todo al catálogo completo oficial)
  if (clearBtn) clearBtn.addEventListener('click', () => {
    resetAllFilters();
  });

  window.resetAllFilters = function() {
    activeType = 'all';
    activeCategory = 'all';
    activeCondition = 'all';
    searchQuery = '';
    activeSort = 'featured';
    currentPage = 1;

    if (topSearch) topSearch.value = '';
    if (sidebarSearch) sidebarSearch.value = '';
    if (sortSelect) sortSelect.value = 'featured';

    syncFilterUI();
    renderCatalog();
  };

  window.resetConditionFilter = function() {
    activeCondition = 'all';
    currentPage = 1;
    syncFilterUI();
    renderCatalog();
  };

  window.resetTypeFilter = function() {
    activeType = 'all';
    syncFilterUI();
    renderCatalog();
  };

  window.resetCatFilter = function() {
    activeCategory = 'all';
    activeType = 'all';
    syncFilterUI();
    renderCatalog();
  };

  window.resetSearchFilter = function() {
    searchQuery = '';
    if (topSearch) topSearch.value = '';
    if (sidebarSearch) sidebarSearch.value = '';
    renderCatalog();
  };

  window.goToCatalogPage = function(p) {
    currentPage = p;
    renderCatalog();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Toggle móvil de filtros
  if (mobileToggle && sidebar) {
    mobileToggle.addEventListener('click', () => {
      sidebar.classList.toggle('hidden');
      sidebar.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // 7. Acciones de Carrito y WhatsApp
  window.addAccessoryToCart = function(accId) {
    const item = masterList.find(i => i.id === accId);
    if (!item) return;

    const existing = cart.find(c => c.id === item.id || c.title === item.title || c.name === item.title);
    if (existing) {
      const nextQty = (Number(existing.qty ?? existing.quantity) || 1) + 1;
      existing.qty = nextQty;
      existing.quantity = nextQty;
    } else {
      const entry = {
        id: item.id,
        title: item.title,
        name: item.title,
        price: item.cleanPrice,
        img: item.img,
        qty: 1,
        quantity: 1,
        color: 'Original',
        capacity: 'Estándar'
      };
      cart.push(typeof normalizeCartItem === 'function' ? normalizeCartItem(entry) : entry);
    }

    if (typeof writeUnifiedCart === 'function') {
      cart = writeUnifiedCart(cart);
    } else {
      localStorage.setItem('redcover_cart', JSON.stringify(cart));
    }
    updateCartCounter();
    showToast(`¡${item.title} agregado a tu bolsa!`);
  };

  window.chatWhatsAppItem = function(title, price) {
    const waPhone = (cmsInner && cmsInner.whatsappNumber && cmsInner.whatsappNumber !== '573001234567')
      ? cmsInner.whatsappNumber
      : (typeof getActiveWhatsappNumber === 'function' ? getActiveWhatsappNumber() : '573118332776');
    const msg = `Hola RedCover Colombia 👋 Estoy interesado en el siguiente equipo:%0A` +
      `📱 Producto: ${title}%0A` +
      `💰 Precio: ${formatCOP(price)}%0A%0A` +
      `¿Podrían confirmarme disponibilidad inmediata y opciones de financiación?`;
    window.open(`https://wa.me/${waPhone}?text=${msg}`, '_blank');
  };

  // Modal de Detalle
  window.viewItemDetail = function(itemId) {
    const item = masterList.find(i => i.id === itemId);
    if (!item) return;

    const modal = document.getElementById('product-modal');
    const modalImg = document.getElementById('modal-product-img');
    const modalBadge = document.getElementById('modal-product-badge');
    const modalCat = document.getElementById('modal-product-cat');
    const modalCondBadge = document.getElementById('modal-condition-badge');
    const modalTitle = document.getElementById('modal-product-title');
    const modalPrice = document.getElementById('modal-product-price');
    const modalDesc = document.getElementById('modal-product-desc');
    const addBtn = document.getElementById('modal-add-cart-btn');
    const configLink = document.getElementById('modal-configurator-link');

    if (modalImg) modalImg.src = item.img;
    if (modalBadge) modalBadge.innerText = item.badge || 'RedCover Colombia';
    if (modalCat) modalCat.innerText = item.displayCategory === 'promociones' ? 'COMBO PROMOCIONAL' : item.displayCategory.toUpperCase();
    if (modalCondBadge) {
      modalCondBadge.innerHTML = (item.itemType === 'device' && typeof renderConditionBadge === 'function')
        ? renderConditionBadge(item)
        : '';
    }
    if (modalTitle) modalTitle.innerText = item.title;
    if (modalPrice) {
      if (item.oldPrice) {
        modalPrice.innerHTML = `<span class="text-sm text-gray-400 line-through mr-2 font-normal">${formatCOP(item.oldPrice)}</span><span>${formatCOP(item.cleanPrice)}</span>`;
      } else {
        modalPrice.innerText = formatCOP(item.cleanPrice);
      }
    }
    if (modalDesc) modalDesc.innerText = item.shortDesc || item.desc || '';

    if (addBtn) {
      addBtn.onclick = () => {
        addAccessoryToCart(item.id);
        closeProductModal();
      };
    }

    if (configLink) {
      if (item.itemType === 'device') {
        configLink.classList.remove('hidden');
        configLink.href = `configuracion.html?id=${item.id}`;
        configLink.onclick = () => localStorage.setItem('redcover_selected_device_id', item.id);
      } else if (item.itemType === 'offer') {
        configLink.classList.remove('hidden');
        configLink.href = 'index.html#promociones';
        configLink.innerHTML = '<span class="material-symbols-outlined text-sm">local_fire_department</span> Ver en Inicio';
      } else {
        configLink.classList.add('hidden');
      }
    }

    if (modal) {
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }
  };

  window.closeProductModal = function() {
    const modal = document.getElementById('product-modal');
    if (modal) {
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }
  };

  // Click en botón de carrito
  const cartBtn = document.getElementById('cart-toggle-btn');
  if (cartBtn) {
    cartBtn.addEventListener('click', () => {
      window.location.href = 'index.html?openCart=true';
    });
  }

  // 8. Soporte de Modo Oscuro Oficial (redcover_dark_mode)
  const DARK_MODE_STORAGE_KEY = 'redcover_dark_mode';

  function initDarkMode() {
    const saved = localStorage.getItem(DARK_MODE_STORAGE_KEY);
    if (saved === 'dark') {
      document.documentElement.classList.add('dark');
      updateDarkModeIcon(true);
    } else {
      document.documentElement.classList.remove('dark');
      updateDarkModeIcon(false);
    }
  }

  window.toggleDarkMode = function() {
    const isDark = document.documentElement.classList.toggle('dark');
    localStorage.setItem(DARK_MODE_STORAGE_KEY, isDark ? 'dark' : 'light');
    updateDarkModeIcon(isDark);
    showToast(isDark ? '🌙 Modo Oscuro activado' : '☀️ Modo Claro activado');
  };

  function updateDarkModeIcon(isDark) {
    const icon = document.getElementById('dark-mode-icon');
    if (icon) icon.innerText = isDark ? 'light_mode' : 'dark_mode';
  }

  initDarkMode();

  // Acceso Universal al Administrador desde Catálogo
  window.openAdminFromAnywhere = function() {
    window.location.href = 'index.html#admin';
  };

  // Render inicial inmediato si ya hay caché de PostgreSQL, o esperar respuesta remota rápida para evitar parpadeo
  if (hasCachedDevices) {
    updateCategoryCounts();
    renderCatalog();
    syncFromRemote(true);
  } else {
    syncFromRemote(false);
  }
})();
