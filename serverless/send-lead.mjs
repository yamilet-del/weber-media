/**
 * Recepcion de leads del formulario de Weber Media.
 *
 * Handler estandar (Request -> Response). Funciona tal cual en:
 *   - Netlify Functions v2   -> netlify/functions/send-lead.mjs
 *   - Vercel Functions       -> api/send-lead.mjs
 *   - Cloudflare Workers     -> como export default { fetch }
 *
 * Variables de entorno (en el panel del hosting, NUNCA en el frontend):
 *   RESEND_API_KEY   clave del proveedor de correo
 *   LEAD_TO_EMAIL    destino, por defecto contact@webermedia.io
 *   LEAD_FROM_EMAIL  remitente verificado del dominio webermedia.io
 *   ALLOWED_ORIGIN   origen permitido, p. ej. https://webermedia.io
 *
 * El dominio debe tener SPF, DKIM y DMARC configurados o los correos
 * acabaran en spam.
 */

const FIELDS = ['fullName', 'company', 'email', 'phone', 'ftdGoal'];
const MAX_LEN = 300;

const esc = (value) =>
  String(value ?? '')
    .slice(0, MAX_LEN)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const json = (status, body, origin) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Headers': 'Content-Type',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
    },
  });

export default async function handler(request, context) {
  const env = (typeof process !== 'undefined' && process.env) || context?.env || {};
  const origin = env.ALLOWED_ORIGIN || 'https://webermedia.io';

  if (request.method === 'OPTIONS') return json(204, {}, origin);
  if (request.method !== 'POST') return json(405, { error: 'method_not_allowed' }, origin);

  let data;
  try {
    data = await request.json();
  } catch {
    return json(400, { error: 'invalid_json' }, origin);
  }

  // Trampa anti-spam: si el campo oculto viene lleno, se descarta en silencio.
  if (String(data.website ?? '').trim() !== '') return json(204, {}, origin);

  const missing = FIELDS.filter((key) => !String(data[key] ?? '').trim());
  if (missing.length) return json(422, { error: 'missing_fields', missing }, origin);

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(data.email).trim())) {
    return json(422, { error: 'invalid_email' }, origin);
  }

  const apiKey = env.RESEND_API_KEY;
  const to = env.LEAD_TO_EMAIL || 'contact@webermedia.io';
  const from = env.LEAD_FROM_EMAIL;

  if (!apiKey || !from) {
    // No se finge un envio correcto: el formulario mostrara el error.
    return json(503, { error: 'mailer_not_configured' }, origin);
  }

  const rows = [
    ['Name', data.fullName],
    ['Company / Broker', data.company],
    ['Corporate email', data.email],
    ['Phone / WhatsApp', data.phone],
    ['Monthly FTD goal', data.ftdGoal],
    ['Language', data.locale],
    ['Page', data.pageUrl],
  ];

  const html = `<table cellpadding="6" style="font-family:Arial,sans-serif;font-size:14px">
${rows.map(([k, v]) => `<tr><td><strong>${esc(k)}</strong></td><td>${esc(v)}</td></tr>`).join('\n')}
</table>`;

  const text = rows.map(([k, v]) => `${k}: ${String(v ?? '').slice(0, MAX_LEN)}`).join('\n');

  const response = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: String(data.email).trim().slice(0, MAX_LEN),
      subject: `New strategy call request — ${String(data.company ?? '').slice(0, 80)}`,
      html,
      text,
    }),
  });

  if (!response.ok) {
    const detail = await response.text();
    console.error('Mailer error', response.status, detail.slice(0, 400));
    return json(502, { error: 'mailer_failed' }, origin);
  }

  return json(200, { ok: true }, origin);
}

/* Cloudflare Workers */
export const onRequest = (context) => handler(context.request, context);
