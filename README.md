# nelcospa.cl (Astro)

Sitio de Nelco SpA en Astro, salida estática. Pensado para pasar luego a WordPress headless.

## Comandos
- `npm install`
- `npm run dev` → http://localhost:4321
- `npm run build` → genera `dist/` (subir su contenido a `public_html` por cPanel)

## Dónde se edita
- Textos, correo, teléfono y redes: `src/data/site.js` (el teléfono/WhatsApp está vacío; al completarlo aparece en Contacto)
- Estilos: `src/styles/global.css`
- Componentes: `src/components/`
- Logo: `public/assets/img/logo-white.png` (header/footer, sobre fondo oscuro), `logo-dark.png` (para fondos claros) y favicon en `public/`
- Foto del hero (opcional): `public/assets/img/hero.webp`

## WordPress headless (pendiente)
`src/lib/wp.js` ya lee Servicios y Flota desde WordPress cuando `WP_URL` está definido (copiar `.env.example` a `.env`).
Necesita dos tipos de contenido con REST activo: `servicio` y `flota` (título = nombre, extracto = descripción).
Sin `WP_URL`, o si WordPress no responde, usa `src/data/site.js`.
