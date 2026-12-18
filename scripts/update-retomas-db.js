#!/usr/bin/env node
/**
 * Sincroniza la tabla oficial de precios máximos y reglas de retoma en PostgreSQL (redcover_store_state).
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { Pool } = require('pg');
require('dotenv').config();

const UTILS_PATH = path.join(__dirname, '..', 'src', 'js', 'modules', 'utils.js');

async function run() {
  if (!process.env.DATABASE_URL) {
    console.error('❌ DATABASE_URL no está definido en .env');
    process.exit(1);
  }

  const utilsSrc = fs.readFileSync(UTILS_PATH, 'utf8');
  const sandbox = { window: {}, localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} }, sessionStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} } };
  vm.createContext(sandbox);
  vm.runInContext(
    utilsSrc + '\nthis.__retoma = { version: RETOMA_LIST_VERSION, devices: DEFAULT_RETOMA_DEVICES }; this.__migrate = migrateLegacyCMSData;',
    sandbox
  );

  const { version, devices } = sandbox.__retoma;
  const pool = new Pool({ connectionString: process.env.DATABASE_URL });

  try {
    const res = await pool.query('SELECT cms_data FROM redcover_store_state WHERE state_key = $1', ['primary_state']);
    if (res.rows.length === 0) {
      console.log('ℹ️ No hay fila primary_state aún en PostgreSQL; se aplicarán los nuevos valores por defecto al guardar desde Admin.');
      return;
    }

    const cmsData = sandbox.__migrate(res.rows[0].cms_data || {});
    cmsData.canjeConfig = {
      version,
      badge: 'Renovación Inteligente RedCover',
      title: 'Plan Canje Oficial:',
      maxText: 'Recibe hasta $3.200.000 COP.',
      desc: 'Guía de precios máximos de retoma. No se reciben equipos con avisos, daños en su carcasa ni pantalla rota (si la batería está por debajo del 84% baja $100.000 COP). Un asesor te dará el valor real al recibirlo.',
      devices
    };
    if (cmsData.iphone16proConfig) {
      cmsData.iphone16proConfig.tradeInTitle = 'Plan Canje RedCover: Recibe hasta $3.200.000';
    }
    if (Array.isArray(cmsData.faqs)) {
      cmsData.faqs = cmsData.faqs.map(f => {
        if (f && f.id === 'faq-canje') {
          return {
            ...f,
            answer: 'Cotizas tu iPhone (11 al 17) o Samsung Galaxy (S24 al S26 Ultra) como guía de precios máximos (hasta $3.200.000 COP). Recibimos equipos sin avisos del sistema, sin daños en su carcasa ni pantalla rota; si la batería está por debajo del 84% baja $100.000 COP. Un asesor revisará tu equipo y te dará el valor real al recibirlo, con borrado seguro frente a ti.'
          };
        }
        return f;
      });
    }

    await pool.query(
      'UPDATE redcover_store_state SET cms_data = $1, updated_at = CURRENT_TIMESTAMP WHERE state_key = $2',
      [JSON.stringify(cmsData), 'primary_state']
    );
    console.log(`✅ PostgreSQL actualizado con ${devices.length} modelos de retoma (versión ${version}).`);
  } finally {
    await pool.end();
  }
}

run().catch(err => {
  console.error('❌ Error actualizando retomas en BD:', err.message);
  process.exit(1);
});
