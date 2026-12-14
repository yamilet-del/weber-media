# Instrucciones para Codex — DNS de webermedia.io en GoDaddy

Pega todo lo que sigue como un solo mensaje en Codex, con el control del
navegador activado y la ventana de Chrome abierta en la cuenta de GoDaddy.

---

Toma el control de la ventana del navegador. Chrome ya está abierto y con
sesión iniciada en GoDaddy como delegado de la cuenta **Jumis weber**
(arriba se lee "Gerardo logged in as: Jumis weber"). No cierres esa sesión,
no cambies de cuenta y no inicies sesión en ningún otro lado.

## Objetivo

Apuntar el dominio `webermedia.io` a Vercel **sin tocar el correo**. El
dominio ya está dado de alta del lado de Vercel; lo único que falta son
tres registros DNS.

## Paso 1 — Abre la zona DNS

Ve a `https://dcc.godaddy.com/control/webermedia.io/dns`

Si esa URL no carga la zona, entra por **My Products → Domains →
webermedia.io → DNS** y llega a la lista de registros.

## Paso 2 — Antes de editar nada, revisa el reenvío

Busca en la configuración del dominio si hay **Domain Forwarding /
Reenvío de dominio** activo para `@` o para `www`.

- Si lo hay, **desactívalo y guarda**. Ese reenvío es el que mantiene las
  IPs de parking y vuelve a pisar los registros A si lo dejas prendido.
- Si no lo hay, sigue.

## Paso 3 — Edita exactamente estos tres registros

Los tres **ya existen**. Se editan, no se agregan. Si tu editor te pide
confirmar algo, confirma solo estos cambios.

| Tipo  | Nombre | Valor actual        | Valor nuevo                            |
|-------|--------|---------------------|----------------------------------------|
| A     | `@`    | `15.197.148.33`     | `216.198.79.1`                         |
| A     | `@`    | `3.33.130.190`      | `64.29.17.1`                           |
| CNAME | `www`  | `@` (webermedia.io) | `dfd8679330ca46bc.vercel-dns-017.com`  |

En los tres, si el campo TTL es editable, ponlo en **600 segundos**
(1/2 hora o "Custom 600"). Así el cambio se ve en minutos y no en una hora.

Guarda.

## Paso 4 — Lo que NO debes tocar

Esto es lo importante. El correo de la empresa corre en Microsoft 365 a
través de estos registros. Si cambias cualquiera, `contact@webermedia.io`
y `yohai@webermedia.io` dejan de recibir correo el mismo día.

- **Nameservers**: siguen siendo `ns47.domaincontrol.com` y
  `ns48.domaincontrol.com`. GoDaddy o Vercel te van a ofrecer cambiarlos a
  `ns1.vercel-dns.com` / `ns2.vercel-dns.com`. **Ignóralo. No los cambies.**
- **MX** → `webermedia-io.mail.protection.outlook.com`
- **TXT** `@` → `v=spf1 include:secureserver.net -all`
- **TXT** `@` → `NETORGFT21371756.onmicrosoft.com`
- **CNAME** `autodiscover` → `autodiscover.outlook.com`
- **TXT** `_dmarc` → `v=DMARC1; p=quarantine; ...`
- Cualquier registro `selector1._domainkey` / `selector2._domainkey` (DKIM)

Si algo de esta lista no coincide con lo que ves en pantalla, **detente y
repórtalo** en vez de adivinar.

## Paso 5 — No hagas nada de esto

- No compres nada, no aceptes ofertas ni renovaciones.
- No cambies la configuración de la cuenta ni datos de pago.
- No borres registros que no estén en la tabla del paso 3.
- No actives el constructor de sitios de GoDaddy ni Airo.

## Paso 6 — Verifica y reporta

Cuando termines, dime:

1. Qué registros quedaron finalmente en `@` y en `www`, copiados tal cual
   de la pantalla.
2. Si había reenvío de dominio activo y si lo apagaste.
3. El TTL con el que quedaron.

Luego comprueba la propagación desde la terminal:

```
nslookup -type=A webermedia.io 8.8.8.8
nslookup -type=CNAME www.webermedia.io 8.8.8.8
nslookup -type=MX webermedia.io 8.8.8.8
```

Lo correcto es ver `216.198.79.1` y `64.29.17.1` en el primero, el CNAME de
Vercel en el segundo, y el MX de Outlook **intacto** en el tercero.
