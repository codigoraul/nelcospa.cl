import { defineConfig } from 'astro/config';

// Salida estática (carpeta dist/) para subir a public_html por cPanel.
export default defineConfig({
  site: 'https://www.nelcospa.cl',
  output: 'static',
  build: { assets: 'assets' },
});
