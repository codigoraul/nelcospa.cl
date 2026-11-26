// Capa de contenido: WordPress headless con respaldo local.
//
// Cómo conectar WordPress más adelante:
//   1. En WP crea dos tipos de contenido (CPT) con REST activado: "servicio" y "flota"
//      (rest_base: servicio y flota). Título = nombre, Extracto = descripción corta.
//   2. Define WP_URL en .env (ver .env.example) y ejecuta `npm run build`.
// Si WP_URL está vacío o WP no responde, se usa src/data/site.js y el sitio no se rompe.

import { servicios as localServicios, flota as localFlota } from '../data/site.js';

const WP_URL = (import.meta.env.WP_URL || '').replace(/\/$/, '');

const stripHtml = (html = '') =>
  html.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

async function fetchType(base) {
  const res = await fetch(`${WP_URL}/wp-json/wp/v2/${base}?per_page=100&orderby=menu_order&order=asc&_fields=slug,title,excerpt`);
  if (!res.ok) throw new Error(`WP ${base}: ${res.status}`);
  const rows = await res.json();
  return rows.map((r) => ({
    slug: r.slug,
    title: stripHtml(r.title?.rendered),
    text: stripHtml(r.excerpt?.rendered),
  }));
}

export async function getContent() {
  if (!WP_URL) return { servicios: localServicios, flota: localFlota, source: 'local' };
  try {
    const [servicios, flota] = await Promise.all([fetchType('servicio'), fetchType('flota')]);
    // Ícono e imagen de cada servicio se asignan por slug desde los datos locales.
    const extraBySlug = Object.fromEntries(localServicios.map((s) => [s.slug, { icon: s.icon, image: s.image, imageAlt: s.imageAlt }]));
    return {
      servicios: (servicios.length ? servicios : localServicios).map((s) => ({ icon: 'tierras', ...(extraBySlug[s.slug] || {}), ...s })),
      flota: flota.length ? flota : localFlota,
      source: 'wordpress',
    };
  } catch (err) {
    console.warn('[wp] usando contenido local:', err.message);
    return { servicios: localServicios, flota: localFlota, source: 'local' };
  }
}
