import type { APIRoute } from 'astro';

/**
 * Recepcion de leads del formulario de Weber Media.
 *
 * Se sirve como funcion de Vercel a traves del adaptador de Astro, no como
 * pagina estatica: de ahi el prerender desactivado.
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

export const prerender = false;

const FIELDS = ['fullName', 'company', 'email', 'phone', 'ftdGoal'] as const;
const MAX_LEN = 300;

const env = (name: string): string => {
  if (typeof process === 'undefined' || !process.env) return '';
  return (process.env[name] ?? '').trim();
};

const esc = (value: unknown): string =>
  String(value ?? '')
    .slice(0, MAX_LEN)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const json = (status: number, body: unknown, origin: string): Response => {
  /* Un 204 no admite cuerpo: devolverlo con uno revienta en el runtime. */
  const empty = status === 204;
  const headers: Record<string, string> = {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
  };
  if (!empty) headers['Content-Type'] = 'application/json';

  return new Response(empty ? null : JSON.stringify(body), { status, headers });
};

const allowedOrigin = (): string => env('ALLOWED_ORIGIN') || 'https://webermedia.io';

export const OPTIONS: APIRoute = () => json(204, {}, allowedOrigin());

export const POST: APIRoute = async ({ request }) => {
  const origin = allowedOrigin();

  let data: Record<string, unknown>;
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

  const apiKey = env('RESEND_API_KEY');
  const to = env('LEAD_TO_EMAIL') || 'contact@webermedia.io';
  const rawFrom = env('LEAD_FROM_EMAIL');

  /*
   * Resend acepta tanto una direccion suelta como "Nombre <direccion>".
   * Si la variable trae solo la direccion se le antepone el nombre, para
   * que la bandeja muestre de quien viene y no una direccion a secas.
   */
  const from = rawFrom && !rawFrom.includes('<')
    ? `Weber Media Website <${rawFrom}>`
    : rawFrom;

  if (!apiKey || !rawFrom) {
    // No se finge un envio correcto: el formulario mostrara el error.
    return json(503, { error: 'mailer_not_configured' }, origin);
  }

  const rows: Array<[string, unknown]> = [
    ['Name', data.fullName],
    ['Company / Broker', data.company],
    ['Corporate email', data.email],
    ['Phone / WhatsApp', data.phone],
    ['Monthly FTD goal', data.ftdGoal],
    ['Language', data.locale],
    ['Page', data.pageUrl],
    ['Received', new Date().toISOString().replace('T', ' ').slice(0, 16) + ' UTC'],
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
};
