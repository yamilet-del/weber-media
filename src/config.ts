/**
 * Datos operativos del sitio.
 * Correo oficial unico: contact@webermedia.io
 * Cualquier otra direccion queda explicitamente fuera del proyecto.
 */

/** Dominio definitivo del cliente. Es el unico que puede llegar a indexarse. */
const PRODUCTION_DOMAIN = 'https://webermedia.io';

/**
 * Lee una variable del entorno de build. Este modulo solo se usa en el
 * servidor (frontmatter de .astro y endpoints), nunca en el bundle del
 * navegador, asi que process.env esta disponible.
 */
function fromEnv(name: string): string {
  if (typeof process === 'undefined' || !process.env) return '';
  return (process.env[name] ?? '').trim();
}

/**
 * Dominio con el que se construyen canonical, hreflang, Open Graph y sitemap.
 * Orden de resolucion:
 *   1. PUBLIC_SITE_URL, si se define a mano.
 *   2. El dominio que Vercel asigna al proyecto, en los despliegues de revision.
 *   3. El dominio definitivo del cliente.
 */
function resolveSite(): string {
  const explicit = (import.meta.env.PUBLIC_SITE_URL ?? '').trim();
  if (explicit) return explicit;

  const vercel = fromEnv('VERCEL_PROJECT_PRODUCTION_URL') || fromEnv('VERCEL_URL');
  if (vercel) return `https://${vercel}`;

  return PRODUCTION_DOMAIN;
}

const RAW_SITE = resolveSite();

export const SITE = {
  domain: RAW_SITE.replace(/\/+$/, ''),
  email: 'contact@webermedia.io',
  whatsappNumber: '525599907845',
  whatsappDisplay: '+52 55 9990 7845',
  whatsappUrl: 'https://wa.me/525599907845',
} as const;

/** Enlace de WhatsApp con mensaje prellenado por idioma. */
export function whatsappLink(message?: string): string {
  if (!message) return SITE.whatsappUrl;
  return `${SITE.whatsappUrl}?text=${encodeURIComponent(message)}`;
}

/**
 * Identificadores de medicion. Vacios a proposito: no se inventan.
 * Se rellenan en .env cuando el cliente los confirme.
 */
export const GTM_ID = (import.meta.env.PUBLIC_GTM_ID ?? '').trim();

/**
 * Endpoint real del formulario. Vacio = el formulario valida pero avisa
 * que la entrega no esta configurada. Nunca simula un envio correcto.
 */
export const LEAD_ENDPOINT = ((): string => {
  const raw = (import.meta.env.PUBLIC_LEAD_ENDPOINT ?? '').trim();
  if (!raw) return '';
  /*
   * La funcion se publica en una ruta con barra final. Sin ella el POST
   * recibe un 308 y el envio se queda colgado, asi que la barra se anade
   * aqui en vez de confiar en como se escribio la variable.
   */
  const isPath = raw.startsWith('/') || /^https?:\/\//.test(raw);
  if (!isPath || raw.includes('?') || raw.endsWith('/')) return raw;
  return raw + '/';
})();

/**
 * Indexacion: cerrada por defecto, con doble cerrojo.
 *
 * Para que el sitio sea indexable deben cumplirse LAS DOS condiciones:
 *   1. PUBLIC_ALLOW_INDEXING = "true"  (decision explicita de una persona)
 *   2. el dominio servido es exactamente PRODUCTION_DOMAIN
 *
 * Asi, un entorno de revision nunca se indexa aunque alguien active la
 * variable por error, y el dominio definitivo tampoco se indexa solo al
 * conectarse: hace falta que el cliente y Gerardo lo aprueben y alguien
 * active la variable a proposito.
 */
const INDEXING_APPROVED =
  String(import.meta.env.PUBLIC_ALLOW_INDEXING ?? '').trim().toLowerCase() === 'true';

export const INDEXABLE = INDEXING_APPROVED && SITE.domain === PRODUCTION_DOMAIN;

/** Conveniencia para las plantillas: lo contrario de INDEXABLE. */
export const NOINDEX = !INDEXABLE;
