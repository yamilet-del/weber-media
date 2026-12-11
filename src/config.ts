/**
 * Datos operativos del sitio.
 * Correo oficial unico: contact@webermedia.io
 * Cualquier otra direccion queda explicitamente fuera del proyecto.
 */

/**
 * Dominio con el que se construyen canonical, hreflang, Open Graph y sitemap.
 * En produccion es webermedia.io; en el despliegue de revision se sobrescribe
 * con PUBLIC_SITE_URL para que las URLs absolutas apunten a ese entorno.
 */
const RAW_SITE = (import.meta.env.PUBLIC_SITE_URL ?? 'https://webermedia.io').trim();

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
 * Bloqueo de indexacion para entornos que no son el sitio definitivo.
 * Con PUBLIC_NOINDEX=true el sitio emite meta robots noindex en todas las
 * paginas y un robots.txt que prohibe el rastreo completo.
 */
export const NOINDEX =
  String(import.meta.env.PUBLIC_NOINDEX ?? '').trim().toLowerCase() === 'true';
