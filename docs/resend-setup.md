# Conectar Resend para la entrega de leads

Estado actual: el endpoint `https://webermedia.io/api/send-lead/` valida,
filtra spam y responde bien, pero devuelve `503 mailer_not_configured`
porque falta `RESEND_API_KEY`. Esto es lo que falta.

---

## 1. Crear la cuenta de Resend  (lo haces tú)

Entra a `https://resend.com` y crea la cuenta con un correo de la empresa.
El plan gratuito da 3.000 correos al mes y 100 al día: de sobra.

No puedo crear cuentas ni manejar contraseñas, así que este paso es tuyo.

## 2. Dar de alta el dominio

Dentro de Resend: **Domains → Add Domain**

- Dominio: `webermedia.io`
- Región: **US East (N. Virginia)** — es la más cercana a LatAm

Resend va a mostrar **tres registros DNS**. Son de la forma:

| Tipo  | Nombre               | Valor                                      |
|-------|----------------------|--------------------------------------------|
| MX    | `send`               | `feedback-smtp.us-east-1.amazonses.com` (prioridad 10) |
| TXT   | `send`               | `v=spf1 include:amazonses.com ~all`        |
| TXT   | `resend._domainkey`  | una clave larga que empieza con `p=`       |

**La clave DKIM es distinta en cada cuenta.** Copia los valores tal cual
los muestre Resend, no los de esta tabla.

### Por qué esto no toca el correo

El MX y el SPF de Resend van sobre el subdominio **`send.webermedia.io`**,
no sobre la raíz. El `MX` de Microsoft 365 y el `TXT` de SPF que ya existen
en `@` **no se tocan**. Son registros nuevos que se suman.

El DKIM firma como `webermedia.io`, así que el DMARC que ya tienen
(`p=quarantine`, alineación relajada) alinea solo. No hay que cambiarlo.

## 3. Meter los registros en GoDaddy

Pega esto en Codex, con el control del navegador y Chrome abierto en
GoDaddy, **junto con los tres valores que te dio Resend**:

> Toma el control del navegador. Chrome está abierto con sesión en GoDaddy
> como delegado de la cuenta Jumis weber. Ve a
> `https://dcc.godaddy.com/control/webermedia.io/dns`.
>
> **Agrega** estos tres registros nuevos. Son altas, no ediciones: ningún
> registro existente se modifica ni se borra.
>
> [aquí pegas los tres registros tal como los muestra Resend]
>
> Reglas:
> - No toques los nameservers (`ns47` / `ns48.domaincontrol.com`).
> - No toques el registro `MX` de `@` que apunta a
>   `webermedia-io.mail.protection.outlook.com`.
> - No toques los `TXT` de `@` (`v=spf1 include:secureserver.net -all` y
>   `NETORGFT21371756.onmicrosoft.com`).
> - No toques `autodiscover` ni `_dmarc`.
> - Si algo no coincide con lo anterior, detente y repórtalo.
>
> Al terminar, dime qué quedó en `send` y en `resend._domainkey`, y
> comprueba:
> ```
> nslookup -type=MX send.webermedia.io 8.8.8.8
> nslookup -type=TXT send.webermedia.io 8.8.8.8
> nslookup -type=TXT resend._domainkey.webermedia.io 8.8.8.8
> nslookup -type=MX webermedia.io 8.8.8.8
> ```
> El último debe seguir devolviendo el MX de Outlook, intacto.

Después, en Resend, dale a **Verify DNS Records**. Tarda unos minutos.

## 4. Crear la clave y ponerla en Vercel

En Resend: **API Keys → Create API Key**

- Nombre: `webermedia-landing`
- Permiso: **Sending access** (no "Full access")
- Dominio: `webermedia.io`

Copia la clave. **Se muestra una sola vez.**

Luego corre esto tú, en PowerShell. La clave se escribe directo en Vercel
y no pasa por el chat:

```
cd "C:\Users\User\Desktop\prueba shopify\weber"; npx vercel env add RESEND_API_KEY production
```

Te va a pedir el valor: pega la clave y Enter.

## 5. Avísame

Yo redespliego (las variables nuevas solo entran con un despliegue) y hago
un envío real de prueba para confirmar que llega a `contact@webermedia.io`,
revisando que no caiga en spam.

---

## Variables que ya están puestas

| Variable           | Valor                      |
|--------------------|----------------------------|
| `LEAD_TO_EMAIL`    | `contact@webermedia.io`    |
| `LEAD_FROM_EMAIL`  | `website@webermedia.io`    |
| `ALLOWED_ORIGIN`   | `https://webermedia.io`    |
| `PUBLIC_SITE_URL`  | `https://webermedia.io`    |

Nota: `website@webermedia.io` es solo el remitente; no necesita existir
como buzón en Microsoft 365. Las respuestas no van ahí — el correo lleva
`Reply-To` con la dirección del lead, así que al responder se le escribe
directo a quien llenó el formulario.
