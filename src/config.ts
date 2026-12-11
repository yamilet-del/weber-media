/**
 * Datos operativos del sitio.
 * Correo oficial unico: contact@webermedia.io
 * Cualquier otra direccion queda explicitamente fuera del proyecto.
 */

/** Dominio definitivo del cliente. Solo aqui se permite la indexacion. */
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
export const LEAD_ENDPOINT = (import.meta.env.PUBLIC_LEAD_ENDPOINT ?? '').trim();

/**
 * Bloqueo de indexacion.
 *
 * Por defecto SOLO el dominio definitivo del cliente es indexable: cualquier
 * otro entorno (vercel.app, staging, pruebas) se sirve con noindex sin que
 * nadie tenga que acordarse de configurarlo. Asi es imposible publicar por
 * error un enlace de revision rastreable por Google.
 *
 * PUBLIC_NOINDEX fuerza el valor en cualquier sentido: true bloquea,
 * false permite.
 */
function resolveNoindex(): boolean {
  const forced = String(import.meta.env.PUBLIC_NOINDEX ?? '').trim().toLowerCase();
  if (forced === 'true') return true;
  if (forced === 'false') return false;
  return SITE.domain !== PRODUCTION_DOMAIN;
}

export const NOINDEX = resolveNoindex();
