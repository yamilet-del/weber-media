import type { APIRoute } from 'astro';
import { SITE, INDEXABLE } from '../config';

/**
 * robots.txt dinamico.
 *
 * Importante: en los entornos que NO deben indexarse el rastreo se permite
 * a proposito. Un "Disallow: /" impediria que los buscadores descargaran la
 * pagina y, por tanto, que leyeran la etiqueta noindex: la URL podria acabar
 * listada igualmente si alguien la enlaza desde fuera. La forma correcta de
 * mantener algo fuera del indice es dejar rastrear y servir noindex.
 */
export const GET: APIRoute = () => {
  const body = INDEXABLE
    ? [
        'User-agent: *',
        'Allow: /',
        'Disallow: /legal/',
        'Disallow: /es/legal/',
        '',
        `Sitemap: ${SITE.domain}/sitemap.xml`,
        '',
      ].join('\n')
    : [
        '# Indexacion no autorizada: este entorno no debe aparecer en buscadores.',
        '# El rastreo se permite a proposito para que los buscadores puedan',
        '# leer la etiqueta noindex que sirve cada pagina. Bloquear el rastreo',
        '# aqui impediria leerla y seria contraproducente.',
        'User-agent: *',
        'Allow: /',
        '',
      ].join('\n');

  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
