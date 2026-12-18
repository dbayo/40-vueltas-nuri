import { defineConfig } from 'astro/config';

export default defineConfig({
  // La muestra se publica en GitHub Pages bajo https://dbayo.github.io/40-vueltas-nuri/
  site: 'https://dbayo.github.io',
  base: '/40-vueltas-nuri/',
  // La barra de desarrollo de Astro tapa el botón de la portada en el móvil.
  devToolbar: { enabled: false },
});
