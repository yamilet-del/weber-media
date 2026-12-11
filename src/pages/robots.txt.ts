import type { APIRoute } from 'astro';
import { SITE, NOINDEX } from '../config';

/**
 * robots.txt dinamico.
 * En el entorno de revision (PUBLIC_NOINDEX=true) prohibe todo el rastreo.
 * En produccion permite el sitio y oculta solo las rutas legales.
 */
export const GET: APIRoute = () => {
  const body = NOINDEX
    ? ['User-agent: *', 'Disallow: /', ''].join('\n')
    : [
        'User-agent: *',
        'Allow: /',
        'Disallow: /legal/',
        'Disallow: /es/legal/',
        '',
        `Sitemap: ${SITE.domain}/sitemap.xml`,
        '',
      ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
