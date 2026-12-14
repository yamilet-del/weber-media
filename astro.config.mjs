// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel/serverless';

/**
 * Weber Media — landing bilingue (EN por defecto, ES en /es/).
 * Salida estatica: sin JS de framework, sin runtime en el servidor.
 */
export default defineConfig({
  site: 'https://webermedia.io',
  output: 'static',
  /* Solo el endpoint del formulario corre en el servidor; las paginas
     se siguen generando estaticas en el build. */
  adapter: vercel(),
  trailingSlash: 'always',
  i18n: {
    locales: ['en', 'es'],
    defaultLocale: 'en',
    routing: {
      prefixDefaultLocale: false,
      redirectToDefaultLocale: false,
    },
  },
  build: {
    inlineStylesheets: 'auto',
    format: 'directory',
  },
  devToolbar: { enabled: false },
  compressHTML: true,
});
