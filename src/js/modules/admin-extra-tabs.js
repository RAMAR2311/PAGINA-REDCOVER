// Módulos compartidos de Administración (Ingeniería de Vanguardia + Preguntas Frecuentes)
// Cargado en index.html y configuracion.html para evitar duplicación de lógica CMS.

const DEFAULT_CMS_FAQS = [
  {
    id: 'faq-exhibicion',
    question: '¿Qué diferencia hay entre los equipos nuevos y los de exhibición?',
    answer: 'En nuestro catálogo y configurador encuentras equipos nuevos sellados (100% libres de operador, homologados en Colombia y con garantía oficial de 1 año) y equipos de exhibición verificados técnicamente en batería, pantalla y chasis, sin reparaciones previas y con respaldo directo RedCover a un precio más económico.'
  },
  {
    id: 'faq-configurador',
    question: '¿Cómo funciona el configurador y la bolsa de compras?',
    answer: 'Seleccionas el modelo, color, capacidad de almacenamiento y estado que prefieras; el sistema calcula de inmediato el precio en COP y la opción estimada a 24 cuotas. Luego puedes agregarlo a tu bolsa o enviar tu configuración directa por WhatsApp con un solo botón.'
  },
  {
    id: 'faq-precio-final',
    question: '¿El precio de la web es el precio final?',
    answer: 'Sí, todos los valores publicados están en Pesos Colombianos (COP) e incluyen factura electrónica legal DIAN. Si decides aplicar el Plan Canje, el bono estimado de tu equipo anterior se descuenta directamente del valor total en tu bolsa de compras.'
  },
  {
    id: 'faq-canje',
    question: '¿Cómo funciona el Plan Canje para entregar mi equipo actual?',
    answer: 'Cotizas tu iPhone (11 al 17) o Samsung Galaxy (S24 al S26 Ultra) como guía de precios máximos (hasta $3.200.000 COP). Recibimos equipos sin avisos del sistema, sin daños en su carcasa ni pantalla rota; si la batería está por debajo del 84% baja $100.000 COP. Un asesor revisará tu equipo y te dará el valor real al recibirlo, con borrado seguro frente a ti.'
  },
  {
    id: 'faq-envios',
    question: '¿Cómo es el retiro en tienda y los envíos fuera de Bogotá?',
    answer: 'Puedes retirar tu equipo sin costo en nuestras tiendas de Bogotá (San Andresito de la 38 — C.C. Caribe, Locales 136 y 197, Lun a Sáb 9:30 AM - 7:30 PM | Dom y Festivos 10:00 AM - 5:00 PM) o coordinar el envío a cualquier ciudad de Colombia directamente con tu asesor por WhatsApp.'
  },
  {
    id: 'faq-financiacion',
    question: '¿Cómo funciona la financiación hasta 24 cuotas sin interés?',
    answer: 'Aplica con tarjetas seleccionadas de Bancolombia, Davivienda, Nu Colombia y Banco de Bogotá previa aprobación de la entidad a través de nuestro canal asistido por WhatsApp. También recibimos pagos presenciales y servicio técnico AST2 con configuración gratuita de tu iCloud+.'
  }
];

const vanguardiaData = {
  iphone: {
    card1: {
      title: 'iPhone 18 Pro & Pro Max',
      tag: 'iPhone 18 Pro Max',
      badge: 'Flagship • Titanio',
      desc: 'Chip A19 Pro, titanio aeroespacial Grado 5 y cámara 48MP con teleobjetivo 5x.',
      img: 'assets/img/iphone-pro.png',
      link: 'catalogo.html?cat=iphone',
      btnText: 'Ver Pro Max'
    },
    card2: {
      title: 'iPhone Air & iPhone 17',
      tag: 'iPhone Air & 17',
      badge: 'Ultra Delgado • 5.5mm',
      desc: 'Diseño ultraligero revolucionario con pantalla ProMotion 120Hz y chip A19.',
      img: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=600&q=80',
      link: 'catalogo.html?cat=iphone',
      btnText: 'Ver iPhone Air'
    }
  },
  mac: {
    card1: {
      title: 'MacBook Pro 14" & 16"',
      tag: 'Gama Profesional',
      badge: 'Apple Silicon M4',
      desc: 'Potencia máxima con M4 Pro/Max, Liquid Retina XDR y hasta 128GB RAM unificada.',
      img: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=600&q=80',
      link: 'catalogo.html?cat=mac',
      btnText: 'Ver MacBook Pro'
    },
    card2: {
      title: 'MacBook Air 13" & 15"',
      tag: 'Ultraligera M3',
      badge: '24h Autonomía',
      desc: 'Diseño ultrafino sin ventiladores, rápida, silenciosa y pantalla Liquid Retina.',
      img: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?auto=format&fit=crop&w=600&q=80',
      link: 'catalogo.html?cat=mac',
      btnText: 'Ver MacBook Air'
    }
  },
  ipad: {
    card1: {
      title: 'iPad Pro M4 (11" y 13")',
      tag: 'Chip M4 • 5.1mm',
      badge: 'Ultra Retina XDR',
      desc: 'Pantalla OLED en tándem de 1000 nits, chip M4 y Apple Pencil Pro.',
      img: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=600&q=80',
      link: 'catalogo.html?cat=ipad',
      btnText: 'Ver iPad Pro'
    },
    card2: {
      title: 'iPad Air M2 & iPad Mini',
      tag: 'Gama Air & Mini',
      badge: 'Versatilidad M2',
      desc: 'Rendimiento épico para estudio y trabajo con compatibilidad Magic Keyboard.',
      img: 'https://images.unsplash.com/photo-1561154464-82e9adf32764?auto=format&fit=crop&w=600&q=80',
      link: 'catalogo.html?cat=ipad',
      btnText: 'Ver iPad Air'
    }
  },
  watch: {
    card1: {
      title: 'Apple Watch Ultra 4',
      tag: 'Chip S11 • 2026',
      badge: 'Titanio 49mm',
      desc: 'Sensor cardíaco cada 5s, Readiness Score, conexión satelital y hasta 84h de batería.',
      img: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=600&q=80',
      link: 'catalogo.html?cat=watch',
      btnText: 'Ver Ultra 4'
    },
    card2: {
      title: 'Apple Watch Series 12',
      tag: 'Series 12 Oficial',
      badge: 'Diseño Ultrafino',
      desc: 'Pantalla OLED gran angular, carga rápida al 80% en 30 min y salud avanzada.',
      img: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80',
      link: 'catalogo.html?cat=watch',
      btnText: 'Ver Series 12'
    }
  },
  airpods: {
    card1: {
      title: 'AirPods Pro 2 MagSafe',
      tag: 'Gama Pro USB-C',
      badge: 'Cancelación 2X',
      desc: 'Audio espacial adaptativo, modo ambiente y estuche con altavoz de rastreo.',
      img: 'https://images.unsplash.com/photo-1600294037681-c80b4cb5b434?auto=format&fit=crop&w=600&q=80',
      link: 'catalogo.html?cat=airpods',
      btnText: 'Ver AirPods Pro'
    },
    card2: {
      title: 'AirPods Max USB-C',
      tag: 'Diadema Premium',
      badge: 'Audio Hi-Fi',
      desc: 'Sonido de alta fidelidad, ecualización adaptativa y almohadillas acústicas.',
      img: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80',
      link: 'catalogo.html?cat=airpods',
      btnText: 'Ver AirPods Max'
    }
  },
  samsung: {
    card1: {
      title: 'Galaxy S26 Ultra',
      tag: 'Titanio & S-Pen',
      badge: 'Galaxy AI • 200 MP',
      desc: 'Cámara 200 MP, zoom espacial 100x, Gorilla Armor y Snapdragon 8 Gen 4.',
      img: 'https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=600&q=80',
      link: 'catalogo.html?cat=samsung',
      btnText: 'Ver S26 Ultra'
    },
    card2: {
      title: 'Galaxy Z Fold & Z Flip',
      tag: 'Z Series Plegable',
      badge: 'Pantalla Plegable',
      desc: 'Pantalla Dynamic AMOLED 2X de 120Hz con bisagra FlexHinge reforzada.',
      img: 'https://images.unsplash.com/photo-1580910051074-3eb694886505?auto=format&fit=crop&w=600&q=80',
      link: 'catalogo.html?cat=samsung',
      btnText: 'Ver Plegables'
    }
  },
  gafas: {
    card1: {
      title: 'Oakley Meta HSTN',
      tag: 'Prizm™ & Video 3K',
      badge: 'Nuevo Lanzamiento',
      desc: 'Montura deportiva O Matter™ IPX4 con cámara POV 12 MP y lentes Prizm Polarized.',
      img: 'https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=600&q=80',
      link: 'catalogo.html?cat=gafas',
      btnText: 'Ver Oakley HSTN'
    },
    card2: {
      title: 'Meta Starfire Kylie',
      tag: 'Edición Especial',
      badge: 'Meta AI Integrada',
      desc: 'Diseño ovalado con cristales, cámara HD 12 MP, audio espacial y estuche con espejo.',
      img: 'https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=600&q=80',
      link: 'catalogo.html?cat=gafas',
      btnText: 'Ver Starfire Kylie'
    }
  },
  accesorios: {
    card1: {
      title: 'Cubos de Carga & MagSafe',
      tag: 'Energía Rápida',
      badge: 'Carga Oficial 20W/40W',
      desc: 'Carga de 0 a 50% en 25 minutos para iPhone, iPad y Apple Watch sellados.',
      img: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/MU7T2_GEO_US?wid=800&hei=800&fmt=jpeg&qlt=90',
      link: 'catalogo.html?tipo=accesorios',
      btnText: 'Ver Cargadores'
    },
    card2: {
      title: 'AirTags & Fundas Kevlar',
      tag: 'Protección Total',
      badge: 'Rastreo & Kevlar',
      desc: 'Rastreo de precisión en Encontrar y fundas grado militar con imanes N52.',
      img: 'https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/airtag-4pack-select-202104?wid=800&hei=800&fmt=jpeg&qlt=90',
      link: 'catalogo.html?tipo=accesorios',
      btnText: 'Ver Protección'
    }
  }
};

const vanguardiaKeys = ['iphone', 'mac', 'ipad', 'watch', 'airpods', 'samsung', 'gafas', 'accesorios'];

window.selectVanguardiaCategory = function(catKey) {
  const sourceObj = (typeof cmsData !== 'undefined' && cmsData && cmsData.vanguardia && cmsData.vanguardia[catKey])
    ? cmsData.vanguardia[catKey]
    : vanguardiaData[catKey];
  if (!sourceObj) return;
  const { card1, card2 } = sourceObj;

  const updateCard = (suffix, card) => {
    const imgEl = document.getElementById(`vanguardia-img-${suffix}`);
    const badgeEl = document.getElementById(`vanguardia-badge-${suffix}`);
    const tagEl = document.getElementById(`vanguardia-category-tag-${suffix}`);
    const titleEl = document.getElementById(`vanguardia-title-${suffix}`);
    const descEl = document.getElementById(`vanguardia-desc-${suffix}`);
    const linkEl = document.getElementById(`vanguardia-link-${suffix}`);
    const linkTextEl = document.getElementById(`vanguardia-link-text-${suffix}`);

    if (imgEl) {
      imgEl.style.opacity = '0.35';
      setTimeout(() => {
        imgEl.src = card.img;
        imgEl.alt = card.title;
        imgEl.style.opacity = '1';
      }, 80);
    }
    if (badgeEl) badgeEl.innerText = card.badge;
    if (tagEl) tagEl.innerText = card.tag;
    if (titleEl) titleEl.innerText = card.title;
    if (descEl) descEl.innerText = card.desc;
    if (linkEl) linkEl.href = card.link;
    if (linkTextEl) linkTextEl.innerText = card.btnText;
  };

  updateCard('1', card1);
  updateCard('2', card2);

  document.querySelectorAll('.vanguardia-btn').forEach(b => {
    const cat = b.getAttribute('data-vanguardia-cat');
    const iconBox = b.querySelector('.vanguardia-icon-box');
    if (cat === catKey) {
      b.classList.remove('bg-gray-50', 'text-gray-900', 'border-gray-200/90');
      b.classList.add('bg-zinc-950', 'text-white', 'border-primary', 'shadow-xs');
      if (iconBox) {
        iconBox.className = 'vanguardia-icon-box w-7 h-7 rounded-lg bg-primary text-white flex items-center justify-center transition-colors shrink-0';
      }
    } else {
      b.classList.remove('bg-zinc-950', 'text-white', 'border-primary', 'shadow-xs');
      b.classList.add('bg-gray-50', 'text-gray-900', 'border-gray-200/90');
      if (iconBox) {
        iconBox.className = 'vanguardia-icon-box w-7 h-7 rounded-lg bg-red-50 text-primary flex items-center justify-center transition-colors shrink-0';
      }
    }
  });
};

function renderAdminFaqsTab(container) {
  if (!Array.isArray(cmsData.faqs) || cmsData.faqs.length === 0) {
    const fallback = (typeof defaultCMSData !== 'undefined' && Array.isArray(defaultCMSData.faqs))
      ? defaultCMSData.faqs
      : DEFAULT_CMS_FAQS;
    cmsData.faqs = JSON.parse(JSON.stringify(fallback));
  }
  container.innerHTML = `
    <div class="space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-gray-200">
        <div>
          <h3 class="text-base font-black text-gray-900">Preguntas Frecuentes (FAQ)</h3>
          <p class="text-xs text-gray-500">Agrega, edita o elimina las preguntas que aparecen en la página principal.</p>
        </div>
        <button type="button" onclick="addAdminFaq()" class="px-4 py-2 rounded-xl bg-primary text-white text-xs font-bold hover:bg-red-700 transition flex items-center gap-1.5">
          <span class="material-symbols-outlined text-sm">add</span> Agregar Pregunta
        </button>
      </div>
      <div class="space-y-4">
        ${cmsData.faqs.map((faq, idx) => `
          <div class="bg-white p-4 rounded-2xl border border-gray-200 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold text-gray-400 uppercase tracking-wider">Pregunta #${idx + 1}</span>
              <button type="button" onclick="deleteAdminFaq(${idx})" class="text-xs font-bold text-red-600 hover:text-red-700 flex items-center gap-1">
                <span class="material-symbols-outlined text-sm">delete</span> Eliminar
              </button>
            </div>
            <div>
              <label class="block text-xs font-bold text-gray-700 mb-1">Pregunta</label>
              <input type="text" id="admin-faq-q-${idx}" value="${escapeHtml(faq.question)}" class="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm font-semibold focus:border-primary focus:outline-none">
            </div>
            <div>
              <label class="block text-xs font-bold text-gray-700 mb-1">Respuesta</label>
              <textarea id="admin-faq-a-${idx}" rows="3" class="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:border-primary focus:outline-none">${escapeHtml(faq.answer)}</textarea>
            </div>
            <div class="flex justify-end">
              <button type="button" onclick="saveAdminFaq(${idx})" class="px-4 py-2 rounded-xl bg-gray-900 text-white text-xs font-bold hover:bg-black transition">
                Guardar cambios
              </button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function addAdminFaq() {
  if (!Array.isArray(cmsData.faqs)) cmsData.faqs = [];
  cmsData.faqs.push({
    id: 'faq-' + Date.now(),
    question: 'Nueva pregunta frecuente',
    answer: 'Escribe aquí la respuesta para tus clientes.'
  });
  saveCMSState();
  if (typeof renderCMSFaqs === 'function') renderCMSFaqs();
  switchAdminTab('faqs');
}

function saveAdminFaq(idx) {
  const q = document.getElementById(`admin-faq-q-${idx}`)?.value?.trim() || '';
  const a = document.getElementById(`admin-faq-a-${idx}`)?.value?.trim() || '';
  if (!q || !a) {
    showToast('⚠️ La pregunta y la respuesta no pueden estar vacías.');
    return;
  }
  cmsData.faqs[idx] = { ...cmsData.faqs[idx], question: q, answer: a };
  saveCMSState();
  if (typeof renderCMSFaqs === 'function') renderCMSFaqs();
  showToast('✅ Pregunta frecuente guardada y actualizada.');
}

function deleteAdminFaq(idx) {
  if (!confirm('¿Eliminar esta pregunta frecuente?')) return;
  cmsData.faqs.splice(idx, 1);
  saveCMSState();
  if (typeof renderCMSFaqs === 'function') renderCMSFaqs();
  switchAdminTab('faqs');
}

let selectedAdminVanguardiaCat = 'iphone';

function renderAdminVanguardiaTab(container) {
  const cats = [
    { key: 'iphone', label: 'iPhone' },
    { key: 'mac', label: 'MacBook' },
    { key: 'ipad', label: 'iPad' },
    { key: 'watch', label: 'Watch' },
    { key: 'airpods', label: 'AirPods' },
    { key: 'samsung', label: 'Samsung' },
    { key: 'gafas', label: 'Gafas' },
    { key: 'accesorios', label: 'Accesorios' }
  ];
  if (!cmsData.vanguardia) cmsData.vanguardia = {};
  const current = cmsData.vanguardia[selectedAdminVanguardiaCat] || JSON.parse(JSON.stringify(vanguardiaData[selectedAdminVanguardiaCat]));

  container.innerHTML = `
    <div class="space-y-5">
      <div class="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h4 class="text-sm font-extrabold text-gray-900">Ingeniería de Vanguardia (2 Tarjetas por Universo)</h4>
          <p class="text-xs text-gray-500">Edita las tarjetas destacadas de cada categoría sin afectar tus demás productos ni configuraciones.</p>
        </div>
        <div class="flex flex-wrap gap-1.5">
          ${cats.map(c => `
            <button type="button" onclick="selectedAdminVanguardiaCat='${c.key}'; renderAdminVanguardiaTab(document.getElementById('admin-tab-content'))" class="px-3 py-1.5 rounded-xl text-xs font-bold ${selectedAdminVanguardiaCat === c.key ? 'bg-primary text-white' : 'bg-white border border-gray-200 text-gray-700 hover:border-primary'}">${c.label}</button>
          `).join('')}
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        ${[1, 2].map(num => {
          const card = num === 1 ? current.card1 : current.card2;
          return `
            <div class="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-3">
              <div class="flex items-center justify-between">
                <span class="text-xs font-extrabold text-gray-900 uppercase">Tarjeta ${num}</span>
                <img id="adm-van-prev-${num}" src="${card.img}" class="w-12 h-12 rounded-xl object-cover bg-zinc-900 border border-gray-300">
              </div>
              <div class="grid grid-cols-2 gap-2">
                <div>
                  <label class="text-[11px] font-bold text-gray-600">Etiqueta Superior (Badge)</label>
                  <input id="adm-van-badge-${num}" type="text" value="${escapeHtml(card.badge || '')}" class="w-full px-3 py-1.5 rounded-xl border border-gray-300 text-xs bg-white">
                </div>
                <div>
                  <label class="text-[11px] font-bold text-gray-600">Subtítulo Rojo (Tag)</label>
                  <input id="adm-van-tag-${num}" type="text" value="${escapeHtml(card.tag || '')}" class="w-full px-3 py-1.5 rounded-xl border border-gray-300 text-xs bg-white">
                </div>
              </div>
              <div>
                <label class="text-[11px] font-bold text-gray-600">Título</label>
                <input id="adm-van-title-${num}" type="text" value="${escapeHtml(card.title || '')}" class="w-full px-3 py-1.5 rounded-xl border border-gray-300 text-xs bg-white">
              </div>
              <div>
                <label class="text-[11px] font-bold text-gray-600">Descripción</label>
                <textarea id="adm-van-desc-${num}" rows="2" class="w-full px-3 py-1.5 rounded-xl border border-gray-300 text-xs bg-white">${escapeHtml(card.desc || '')}</textarea>
              </div>
              <div>
                <label class="text-[11px] font-bold text-gray-600">URL de Imagen</label>
                <div class="flex gap-2">
                  <input id="adm-van-img-${num}" type="text" value="${escapeHtml(card.img || '')}" oninput="document.getElementById('adm-van-prev-${num}').src=this.value" class="flex-1 px-3 py-1.5 rounded-xl border border-gray-300 text-xs bg-white">
                  <label class="px-3 py-1.5 rounded-xl bg-zinc-900 text-white text-xs font-bold hover:bg-primary transition-colors cursor-pointer inline-flex items-center gap-1 shrink-0">
                    Subir
                    <input type="file" accept="image/*" class="hidden" onchange="handleAdminImageUpload(this, 'adm-van-img-${num}', 'adm-van-prev-${num}')">
                  </label>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-2">
                <div>
                  <label class="text-[11px] font-bold text-gray-600">Texto del Botón</label>
                  <input id="adm-van-btn-${num}" type="text" value="${escapeHtml(card.btnText || '')}" class="w-full px-3 py-1.5 rounded-xl border border-gray-300 text-xs bg-white">
                </div>
                <div>
                  <label class="text-[11px] font-bold text-gray-600">Enlace (Link)</label>
                  <input id="adm-van-link-${num}" type="text" value="${escapeHtml(card.link || '')}" class="w-full px-3 py-1.5 rounded-xl border border-gray-300 text-xs bg-white">
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="flex justify-end">
        <button type="button" onclick="saveAdminVanguardia('${selectedAdminVanguardiaCat}')" class="px-5 py-2.5 rounded-xl crimson-btn text-white text-xs font-bold shadow-md flex items-center gap-2">
          <span class="material-symbols-outlined text-sm">save</span> Guardar Universo (${selectedAdminVanguardiaCat.toUpperCase()})
        </button>
      </div>
    </div>
  `;
}

function saveAdminVanguardia(catKey) {
  if (!cmsData.vanguardia) cmsData.vanguardia = {};
  cmsData.vanguardia[catKey] = {
    card1: {
      badge: document.getElementById('adm-van-badge-1').value.trim(),
      tag: document.getElementById('adm-van-tag-1').value.trim(),
      title: document.getElementById('adm-van-title-1').value.trim(),
      desc: document.getElementById('adm-van-desc-1').value.trim(),
      img: document.getElementById('adm-van-img-1').value.trim(),
      btnText: document.getElementById('adm-van-btn-1').value.trim(),
      link: document.getElementById('adm-van-link-1').value.trim()
    },
    card2: {
      badge: document.getElementById('adm-van-badge-2').value.trim(),
      tag: document.getElementById('adm-van-tag-2').value.trim(),
      title: document.getElementById('adm-van-title-2').value.trim(),
      desc: document.getElementById('adm-van-desc-2').value.trim(),
      img: document.getElementById('adm-van-img-2').value.trim(),
      btnText: document.getElementById('adm-van-btn-2').value.trim(),
      link: document.getElementById('adm-van-link-2').value.trim()
    }
  };
  saveCMSState();
  if (typeof window.selectVanguardiaCategory === 'function') {
    window.selectVanguardiaCategory(catKey);
  }
  showToast(`✅ Universo ${catKey.toUpperCase()} guardado y actualizado en vivo`);
}
