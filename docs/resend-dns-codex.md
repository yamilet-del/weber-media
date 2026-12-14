# Registros DNS de Resend — instrucciones para Codex

Yohai creo la cuenta de Resend y dio de alta `webermedia.io`. Resend genero tres
registros que hay que **AGREGAR** en GoDaddy. Son altas nuevas sobre subdominios:
no se edita ni se borra nada de lo que ya existe.

Pega el bloque de abajo en Codex con control del navegador.

---

## Prompt para Codex

```
Abre https://dcc.godaddy.com/control/webermedia.io/dns en la sesion ya iniciada
de GoDaddy (cuenta "Jumis weber").

AGREGA estos tres registros. No edites ni borres ningun registro existente.

1) Tipo:  TXT
   Nombre: resend._domainkey
   Valor:  p=MIGfMA0GCSqGSIb3DQEBAQUAA4GNADCBiQKBgQCxIz21CPTgPRSvCh+HjorB4WivAOf8J6Yrtn9m8S5XWIhOhr3ogbXNZ5OxeXcgU/112nNaJLuoMSiC3UCrzGXtxSgWA2Zd1+5RpaYBEvboSfAE4JChMfyu+btVr7Ua1nZuek/wuh2OMjfyaFVbRQjlj2BxZkDr4BR8GFYtvSGtfwIDAQAB
   TTL:    600 segundos (1/2 hora)

2) Tipo:  CNAME
   Nombre: rsend
   Valor:  rsend-apne1.forge.rmta.net
   TTL:    600 segundos (1/2 hora)

3) Tipo:  CNAME
   Nombre: send
   Valor:  send.forge.rmta.net
   TTL:    600 segundos (1/2 hora)

El valor del TXT va completo, en una sola linea, tal cual esta arriba: empieza en
"p=" y termina en "AQAB". No le agregues comillas, no lo partas en varias cadenas
y no le antepongas "v=DKIM1". GoDaddy agrega el dominio solo, asi que el nombre va
relativo: escribe "resend._domainkey", no "resend._domainkey.webermedia.io".

NO TOQUES, bajo ninguna circunstancia:
- Los servidores de nombres (ns47.domaincontrol.com / ns48.domaincontrol.com).
  Si GoDaddy o cualquier pantalla ofrece cambiarlos, ignoralo.
- El registro MX de la raiz (@ -> webermedia-io.mail.protection.outlook.com,
  prioridad 0). Es el correo de Microsoft 365 de la empresa.
- Los dos TXT de la raiz:
  "v=spf1 include:secureserver.net -all"
  "NETORGFT21371756.onmicrosoft.com"
- El CNAME de autodiscover (-> autodiscover.outlook.com).
- El TXT de _dmarc.
- Cualquier registro *._domainkey que ya exista y no sea el de Resend.
- Los registros A de la raiz (64.29.17.1 y 216.198.79.1) ni el CNAME de www
  (-> dfd8679330ca46bc.vercel-dns-017.com). Esos son los de Vercel y ya funcionan.

Al terminar, confirma por pantalla que los tres registros nuevos aparecen en la
lista y que el MX, los dos TXT de la raiz y los servidores de nombres siguen
exactamente igual que antes. Reporta el estado final.
```

---

## Verificacion (la corro yo despues)

```
nslookup -type=TXT resend._domainkey.webermedia.io 8.8.8.8
nslookup -type=CNAME rsend.webermedia.io 8.8.8.8
nslookup -type=CNAME send.webermedia.io 8.8.8.8
nslookup -type=MX webermedia.io 8.8.8.8
nslookup -type=TXT webermedia.io 8.8.8.8
```

Los dos ultimos tienen que devolver lo mismo que antes del cambio: el MX de
Outlook y los dos TXT de la raiz intactos.

## Notas

- **Por que no se toca el SPF de la raiz.** Resend firma desde el subdominio
  `send`, no desde la raiz, asi que no necesita entrar en el SPF de Microsoft 365.
  Los dos sistemas conviven sin pisarse.
- **Region.** El valor `rsend-apne1` indica que la cuenta quedo en
  Asia-Pacifico (Tokio). Funciona igual; para un formulario de contacto el
  retraso extra es irrelevante. Si algun dia se usa para envios masivos a LatAm
  conviene mover la cuenta a US East, pero eso implica regenerar estos registros.
- **La API key ya esta puesta.** Yohai la envio el 14/12/2026 y quedo cargada en
  Vercel como `RESEND_API_KEY` de produccion. Comprobado contra el endpoint real:
  Resend responde `403 "The webermedia.io domain is not verified"`, es decir que
  autentica la clave y solo le falta el dominio. En cuanto estos tres registros
  esten arriba y Yohai pulse "Verify DNS Records", el formulario entrega.
