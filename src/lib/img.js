// Imágenes responsivas: cada foto existe en public/ como nombre-<ancho>.webp
export const W = {
  hero: [768, 1280, 1920],   // slider portada y fotos grandes de servicio
  gal: [480, 800, 1600],     // galería y nosotros
  card: [400, 800, 1280],          // tarjetas de servicios
};
const base = (src) => src.replace(/\.webp$/, '');
export const pick = (src, w) => `${base(src)}-${w}.webp`;
export const srcset = (src, widths) => widths.map((w) => `${pick(src, w)} ${w}w`).join(', ');
