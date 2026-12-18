#!/usr/bin/env node
/**
 * Script de optimización de catálogo RedCover Colombia
 * Extrae todas las imágenes codificadas en Base64 (data:image/...;base64,...)
 * de src/data/catalog.js (y de PostgreSQL si DATABASE_URL está configurado),
 * las convierte a archivos .webp optimizados en assets/uploads/ usando Sharp
 * y reemplaza los Base64 con rutas relativas ligeras.
 */

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const sharp = require('sharp');
require('dotenv').config();

const ROOT_DIR = path.resolve(__dirname, '..');
const CATALOG_PATH = path.join(ROOT_DIR, 'src', 'data', 'catalog.js');
const UPLOADS_DIR = path.join(ROOT_DIR, 'assets', 'uploads');

if (!fs.existsSync(UPLOADS_DIR)) {
  fs.mkdirSync(UPLOADS_DIR, { recursive: true });
}

const DATA_URI_RE = /^data:image\/[a-zA-Z0-9+.-]+;base64,(.+)$/;
const hashToPath = new Map();

async function convertDataUriToWebp(dataUri, labelPrefix = 'catalog') {
  if (typeof dataUri !== 'string') return dataUri;
  const match = dataUri.match(DATA_URI_RE);
  if (!match) return dataUri;

  const buffer = Buffer.from(match[1], 'base64');
  const hash = crypto.createHash('sha256').update(buffer).digest('hex').slice(0, 12);
  if (hashToPath.has(hash)) {
    return hashToPath.get(hash);
  }

  const safePrefix = String(labelPrefix || 'catalog').replace(/[^a-z0-9_-]/gi, '-').slice(0, 32);
  const fileName = `${safePrefix}-${hash}.webp`;
  const outputPath = path.join(UPLOADS_DIR, fileName);
  const relativeUrl = `assets/uploads/${fileName}`;

  if (!fs.existsSync(outputPath)) {
    await sharp(buffer)
      .resize(1200, 1200, { fit: 'inside', withoutEnlargement: true })
      .webp({ quality: 82, effort: 4 })
      .toFile(outputPath);
  }

  hashToPath.set(hash, relativeUrl);
  return relativeUrl;
}

async function processCollection(items) {
  let convertedCount = 0;
  if (!Array.isArray(items)) return convertedCount;

  for (const item of items) {
    if (!item || typeof item !== 'object') continue;
    const prefix = item.id || 'item';

    if (typeof item.img === 'string' && DATA_URI_RE.test(item.img)) {
      item.img = await convertDataUriToWebp(item.img, prefix);
      convertedCount++;
    }

    if (Array.isArray(item.colorImages)) {
      for (let i = 0; i < item.colorImages.length; i++) {
        if (typeof item.colorImages[i] === 'string' && DATA_URI_RE.test(item.colorImages[i])) {
          item.colorImages[i] = await convertDataUriToWebp(item.colorImages[i], `${prefix}-c${i + 1}`);
          convertedCount++;
        }
      }
    }

    if (Array.isArray(item.colors)) {
      for (let i = 0; i < item.colors.length; i++) {
        const col = item.colors[i];
        if (col && typeof col.img === 'string' && DATA_URI_RE.test(col.img)) {
          col.img = await convertDataUriToWebp(col.img, `${prefix}-c${i + 1}`);
          convertedCount++;
        }
      }
    }
  }
  return convertedCount;
}

async function processCmsData(cmsData) {
  let convertedCount = 0;
  if (!cmsData || typeof cmsData !== 'object') return convertedCount;

  convertedCount += await processCollection(cmsData.accessories);
  convertedCount += await processCollection(cmsData.offers);

  if (Array.isArray(cmsData.bentoCards)) {
    for (const card of cmsData.bentoCards) {
      if (card && typeof card.img === 'string' && DATA_URI_RE.test(card.img)) {
        card.img = await convertDataUriToWebp(card.img, card.id || 'bento');
        convertedCount++;
      }
    }
  }

  if (Array.isArray(cmsData.heroSlides)) {
    for (const slide of cmsData.heroSlides) {
      if (slide && typeof slide.mediaUrl === 'string' && DATA_URI_RE.test(slide.mediaUrl)) {
        slide.mediaUrl = await convertDataUriToWebp(slide.mediaUrl, slide.id || 'slide');
        convertedCount++;
      }
    }
  }

  if (cmsData.vanguardia && typeof cmsData.vanguardia === 'object') {
    for (const key of Object.keys(cmsData.vanguardia)) {
      const group = cmsData.vanguardia[key];
      for (const cardKey of ['card1', 'card2']) {
        const card = group && group[cardKey];
        if (card && typeof card.img === 'string' && DATA_URI_RE.test(card.img)) {
          card.img = await convertDataUriToWebp(card.img, `van-${key}-${cardKey}`);
          convertedCount++;
        }
      }
    }
  }

  return convertedCount;
}

async function run() {
  const beforeBytes = fs.statSync(CATALOG_PATH).size;
  const catalog = require(CATALOG_PATH);
  const devices = catalog.allCatalogDevices || [];
  const accessories = catalog.allCatalogAccessories || [];
  const offers = catalog.allCatalogOffers || [];

  let totalFileConverted = 0;
  totalFileConverted += await processCollection(devices);
  totalFileConverted += await processCollection(accessories);
  totalFileConverted += await processCollection(offers);

  const fileHeader =
    '    const IMG_IPHONE_PRO = "assets/img/iphone-pro.png";\n' +
    '    const IMG_IPHONE_16 = "assets/img/iphone-16.png";\n' +
    '    const IMG_MACBOOK = "assets/img/macbook.png";\n' +
    '    const IMG_IPAD = "assets/img/ipad.png";\n' +
    '    const IMG_WATCH = "assets/img/watch.png";\n' +
    '    const IMG_AIRPODS = "assets/img/airpods.png";\n' +
    '    const IMG_MAGSAFE = "assets/img/magsafe.png";\n' +
    '    const IMG_CASE = "assets/img/case.png";\n\n' +
    '    let allCatalogDevices = ';

  const output =
    fileHeader +
    JSON.stringify(devices, null, 2) +
    ';\n\nconst allCatalogAccessories = ' +
    JSON.stringify(accessories, null, 2) +
    ';\n\nconst allCatalogOffers = ' +
    JSON.stringify(offers, null, 2) +
    ';\n\nif (typeof window !== "undefined") {\n' +
    '  window.allCatalogDevices = allCatalogDevices;\n' +
    '  window.allCatalogAccessories = allCatalogAccessories;\n' +
    '  window.allCatalogOffers = allCatalogOffers;\n' +
    '}\n\nif (typeof module !== "undefined" && module.exports) {\n' +
    '  module.exports = { allCatalogDevices, allCatalogAccessories, allCatalogOffers };\n' +
    '}\n';

  fs.writeFileSync(CATALOG_PATH, output, 'utf8');
  const afterBytes = fs.statSync(CATALOG_PATH).size;

  console.log(`✅ catalog.js optimizado: ${totalFileConverted} imágenes Base64 convertidas a WebP.`);
  console.log(`📉 Tamaño de catalog.js: ${(beforeBytes / 1024).toFixed(1)} KB → ${(afterBytes / 1024).toFixed(1)} KB`);

  if (process.env.DATABASE_URL) {
    const { Pool } = require('pg');
    const pool = new Pool({ connectionString: process.env.DATABASE_URL });
    try {
      const res = await pool.query('SELECT devices, cms_data FROM redcover_store_state WHERE state_key = $1', ['primary_state']);
      if (res.rows.length > 0) {
        const dbDevices = res.rows[0].devices || [];
        const dbCms = res.rows[0].cms_data || {};
        let dbConverted = 0;
        dbConverted += await processCollection(dbDevices);
        dbConverted += await processCmsData(dbCms);

        if (dbConverted > 0) {
          await pool.query(
            'UPDATE redcover_store_state SET devices = $1, cms_data = $2, updated_at = CURRENT_TIMESTAMP WHERE state_key = $3',
            [JSON.stringify(dbDevices), JSON.stringify(dbCms), 'primary_state']
          );
          console.log(`☁️ PostgreSQL actualizado: ${dbConverted} imágenes Base64 reemplazadas por rutas WebP.`);
        } else {
          console.log('☁️ PostgreSQL ya no tenía imágenes Base64 pendientes.');
        }
      }
    } catch (dbErr) {
      console.warn('⚠️ No se pudo conectar a PostgreSQL para migrar BD:', dbErr.message);
    } finally {
      await pool.end();
    }
  }
}

run().catch(err => {
  console.error('❌ Error optimizando catálogo:', err);
  process.exit(1);
});
