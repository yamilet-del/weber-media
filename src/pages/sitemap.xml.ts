import type { APIRoute } from 'astro';
import { SITE, INDEXABLE } from '../config';

/**
 * Sitemap con los pares de idioma. Solo las dos paginas indexables:
 * las legales llevan noindex mientras no haya textos definitivos.
 * Fuera del dominio definitivo aprobado se entrega vacio.
 */
const PAGES = [
  { path: '/', priority: '1.0' },
  { path: '/es/', priority: '0.9' },
];

export const GET: APIRoute = () => {
  const alternates = [
    `<xhtml:link rel="alternate" hreflang="en" href="${SITE.domain}/"/>`,
    `<xhtml:link rel="alternate" hreflang="es" href="${SITE.domain}/es/"/>`,
    `<xhtml:link rel="alternate" hreflang="x-default" href="${SITE.domain}/"/>`,
  ].join('\n    ');

  const urls = !INDEXABLE
    ? ''
    : PAGES.map(
        (page) => `  <url>
    <loc>${SITE.domain}${page.path}</loc>
    ${alternates}
    <changefreq>monthly</changefreq>
    <priority>${page.priority}</priority>
  </url>`
      ).join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
