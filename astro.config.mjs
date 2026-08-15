// @ts-check
import { defineConfig } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  // TODO: cuando compres el dominio, poné la URL final acá (ej. "https://tudominio.dev")
  // Mientras tanto sirve para generar el sitemap y las URLs absolutas del RSS.
  site: 'https://tu-usuario.github.io',
  base: '/blog-programacion',
  vite: {
    plugins: [tailwindcss()]
  }
});