# Weber Media — landing bilingüe

Landing page B2B para la captación de brokers de Forex y firmas de Prop Trading
en Latinoamérica hispanohablante. Inglés por defecto, español en `/es/`.

**Estado: desarrollo local. Nada publicado. No se ha tocado el dominio ni el DNS.**

---

## Requisitos

- Node.js 20 o superior
- npm 10 o superior
- Git (solo para versionar; el sitio no lo necesita para correr)

## Cómo trabajar en local

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # genera dist/
npm run preview    # sirve dist/
```

Scripts de un solo uso (ya ejecutados; solo hace falta repetirlos si cambia
el arte o los países marcados en el mapa):

```bash
npm run build:map     # regenera la geometría del mapa de LatAm
npm run build:icons   # regenera favicons y la imagen Open Graph
```

---

## Estructura

```
.env.example           plantilla de variables, sin valores reales
src/
  assets/logo/         logotipo, isotipo y versión en blanco (fuente)
  config.ts            correo, WhatsApp, GTM y endpoint del formulario
  i18n/
    en.ts  es.ts       TODO el texto del sitio vive aquí
    types.ts index.ts  contrato de contenido y utilidades de idioma
  layouts/Base.astro   head, metadatos, hreflang, JSON-LD, GTM
  components/          Header, Hero, ScopeStrip, Services, WhyUs,
                       Methodology, Tiers, ContactForm, Footer,
                       WhatsAppFloat, LatamMap, Logo, Icon, ServiceGlyph
  pages/               / (EN) · /es/ · páginas legales con noindex
  scripts/site.ts      menú, selector de idioma, apariciones, formulario, dataLayer
  styles/              fonts.css · tokens.css · global.css
serverless/send-lead.mjs   función de recepción de leads lista para desplegar
public/                fuentes, favicons, og-image, robots.txt, sitemap.xml
```

**Para cambiar un texto no se toca ningún componente:** todo está en
`src/i18n/en.ts` y `src/i18n/es.ts`, con la misma forma en los dos idiomas.

---

## Configuración pendiente

Copiar `.env.example` a `.env` y rellenar. Mientras estén vacías, el sitio
funciona pero sin medición y sin entrega de leads.

| Variable | Qué es | Dónde se usa |
|---|---|---|
| `PUBLIC_SITE_URL` | Dominio con el que se construyen canonical, hreflang, Open Graph y sitemap | Vacía = `https://webermedia.io`. En revisión, la URL de Vercel |
| `PUBLIC_ALLOW_INDEXING` | Autoriza la indexación. **Cerrada por defecto** | Solo surte efecto si además se sirve `https://webermedia.io` |
| `PUBLIC_GTM_ID` | Contenedor de GTM (`GTM-XXXXXXX`) | Si está vacía, no se inyecta ningún script de terceros |
| `PUBLIC_LEAD_ENDPOINT` | URL de la función que recibe el formulario | Si está vacía, el formulario valida y avisa que la entrega no está configurada |
| `RESEND_API_KEY` | Clave del proveedor de correo | Solo en el servidor, nunca en el frontend |
| `LEAD_TO_EMAIL` | `contact@webermedia.io` | Destino de los leads |
| `LEAD_FROM_EMAIL` | Remitente verificado de `webermedia.io` | Requiere SPF, DKIM y DMARC |

### Medición

El `dataLayer` existe siempre, aunque GTM no esté configurado. Eventos que
emite el sitio:

| Evento | Cuándo | Parámetros |
|---|---|---|
| `cta_click` | Clic en cualquier CTA | `cta_location`, `cta_text` |
| `whatsapp_click` | Clic en cualquier enlace de WhatsApp | `cta_location` |
| `form_start` | Primera interacción con el formulario | `form_id` |
| `generate_lead` | Envío correcto y confirmado por el servidor | `form_id`, `ftd_goal`, `language` |
| `language_switch` | Cambio EN/ES | `language` |

`generate_lead` **solo** se dispara cuando el endpoint responde 2xx. No hay
eventos de éxito simulados.

### Formulario

`serverless/send-lead.mjs` es un handler estándar (`Request` → `Response`) que
corre tal cual en Netlify Functions v2, Vercel Functions o Cloudflare Workers.
Valida en servidor, descarta la trampa anti-spam y envía por Resend.

Comportamiento del frontend, por diseño:

- Sin endpoint configurado → valida y avisa que la entrega no está conectada.
  **Nunca muestra un éxito falso.**
- Con endpoint y error del servidor → muestra el error y remite a
  `contact@webermedia.io` y a WhatsApp.
- Con endpoint y respuesta correcta → confirma y dispara `generate_lead`.

---

## Decisiones que necesitan visto bueno del cliente

1. **Textos en español.** Traducidos aquí a partir del brief; el título y el
   subtítulo en inglés quedan literales como los escribió el cliente.
2. **Rojo de validación** (`#F87171`): único color fuera de la paleta, usado
   solo en mensajes de error, siempre acompañado de icono y texto.
3. **Botón flotante de WhatsApp**: círculo oscuro con borde dorado, en vez del
   verde oficial de WhatsApp, para no romper la estética. Cambiarlo es una línea
   en `global.css`.
4. **Disclaimer del pie** sobre servicios B2B y ausencia de asesoría de
   inversión: redacción propuesta, pendiente de aprobación legal.
5. **Franja de alcance** bajo el hero: único módulo añadido al brief. Solo
   contiene datos ya declarados (mercados y canales). Se puede eliminar sin
   afectar al resto.
6. **Isotipo**: se usa con sus colores originales en favicon y Open Graph, y el
   logotipo en blanco dentro del sitio. Si se prefiere unificar, se puede
   entregar una variante del isotipo en dorado.

---

## Pendientes técnicos

- Identificadores de GA4 y GTM.
- Proveedor de envío del formulario y su cuenta.
- SPF, DKIM y DMARC de `webermedia.io` (desde GoDaddy, con autorización).
- Hosting definitivo y a dónde apunta el dominio; SSL.
- Aviso de privacidad y términos del servicio: **no entregados**. Las dos rutas
  existen con `noindex` y un aviso de documento en preparación, para que ningún
  enlace del pie quede roto.
- Aviso de cookies y Consent Mode v2 si habrá tráfico de la UE o Reino Unido.
- Canónica del dominio: raíz o `www`.
- Mensaje prellenado de WhatsApp en EN y ES (ya hay uno propuesto).
- Restricciones de compliance del cliente sobre el lenguaje permitido.
- CRM, si los leads deben entrar también a una herramienta además del correo.

---

## Notas de implementación

- **Correo**: `contact@webermedia.io` es la única dirección del proyecto, por
  indicación expresa del cliente. Ninguna otra dirección aparece en el código,
  los metadatos ni el contenido.
- **WhatsApp**: `https://wa.me/525599907845` en el botón flotante, el hero, la
  sección de contacto y el pie.
- **Rendimiento**: salida estática, sin framework en el cliente. ~5 KB de JS
  propio, dos archivos de fuente autoalojados, CSS propio sin librerías.
- **Accesibilidad**: enlace de salto al contenido, foco visible en todo control,
  jerarquía de encabezados correcta, errores de formulario con icono y texto
  (nunca solo color), `prefers-reduced-motion` respetado, áreas táctiles de
  44 px mínimo.
- **El mapa del hero** se genera desde Natural Earth; no es un dibujo a mano ni
  una imagen de stock. Se oculta por debajo de 1024 px.

---

## Repositorio y seguridad

El repositorio es **privado**. El proyecto no contiene ninguna credencial: las
claves viven en variables de entorno del hosting y nunca en el código.

**Qué se versiona**
- Todo el código fuente, el contenido de los dos idiomas y los estilos.
- `public/` con fuentes, favicons e imagen Open Graph.
- `src/assets/logo/` con los archivos de marca entregados por el cliente.
- `.env.example`, la plantilla **sin valores**.
- `package-lock.json`, para que la instalación sea reproducible.

**Qué nunca se versiona** (ver `.gitignore`)
- `node_modules/`, `dist/` y `.astro/`: se regeneran con `npm install` y `npm run build`.
- Cualquier `.env` real, y cualquier `*.pem`, `*.key`, `credentials.json` o
  `secrets*.json`.
- Carpetas de despliegue (`.netlify/`, `.vercel/`, `.wrangler/`), registros y
  archivos de sistema o de editor.

**Antes de cada commit**, comprobar que no entra nada sensible:

```bash
git status
git diff --cached --name-only
```

Si alguna vez se sube una clave por error, no basta con borrarla en un commit
posterior: hay que **rotarla en el proveedor** y reescribir el historial.

---

## Despliegue

Pendiente de autorización. El sitio es estático: `npm run build` produce `dist/`,
que se puede servir desde Netlify, Vercel, Cloudflare Pages o un hosting
tradicional.

- Comando de build: `npm run build`
- Carpeta de publicación: `dist`
- Variables de entorno: las de la tabla de arriba, configuradas en el panel del
  hosting, nunca en el repositorio.
- La función de `serverless/send-lead.mjs` se copia a la ruta que pida la
  plataforma (`netlify/functions/`, `api/`, o el worker correspondiente).

**No se ha tocado el dominio ni el DNS.** El acceso delegado en GoDaddy sigue
sin usarse.

---

## Indexación

La indexación está **cerrada por defecto** y tiene **dos cerrojos**. Para que
el sitio aparezca en buscadores deben cumplirse las dos condiciones a la vez:

1. `PUBLIC_ALLOW_INDEXING=true` — una decisión explícita de una persona.
2. El dominio servido es exactamente `https://webermedia.io`.

Esto significa que:

- Un entorno de revisión (`.vercel.app`, staging, pruebas) **nunca** se indexa,
  ni siquiera si alguien activa la variable por error.
- Conectar el dominio definitivo **no** activa la indexación por sí solo. Hace
  falta que el cliente y Gerardo lo aprueben y que alguien active la variable
  a propósito.

| Entorno | `PUBLIC_ALLOW_INDEXING` | Resultado |
|---|---|---|
| `*.vercel.app` | sin definir o `true` | No indexable |
| `webermedia.io` | sin definir | No indexable |
| `webermedia.io` | `true` | **Indexable** |

### Por qué el `robots.txt` permite el rastreo cuando no queremos indexar

Parece contradictorio, pero es la forma correcta y está documentada por Google.

Un `Disallow: /` **impide que el buscador descargue la página**. Si no la
descarga, nunca lee la etiqueta `noindex` que lleva dentro. El resultado es el
contrario del buscado: si alguien enlaza la URL desde fuera, Google puede
listarla igualmente —sin descripción, pero listada— y además no tiene forma de
enterarse de que no debía hacerlo.

Por eso, en los entornos que no deben indexarse el sitio:

- **Permite el rastreo** en `robots.txt`, con un comentario que explica por qué.
- Sirve `<meta name="robots" content="noindex, follow">` en todas las páginas,
  en los dos idiomas.
- Entrega un `sitemap.xml` vacío y sin referencia en `robots.txt`.

Se usa `follow` y no `nofollow` a propósito: así el rastreador sigue los enlaces
internos y llega también a `/es/` y a las páginas legales para leer el
`noindex` de cada una. Con `nofollow` podría quedarse solo con la primera
página que visitara.

Cuando llegue el momento de publicar de verdad, el `robots.txt` pasa solo a
permitir la indexación, ocultar las rutas legales y anunciar el sitemap.

El `robots.txt` y el `sitemap.xml` se generan en el build desde `src/pages/`,
no son archivos estáticos: cambian solos según el entorno.

### Para publicar en el dominio definitivo

Una vez aprobado por el cliente y por Gerardo, en Vercel:

```
PUBLIC_SITE_URL=https://webermedia.io
PUBLIC_ALLOW_INDEXING=true
```

y conectar el dominio. Las páginas legales seguirán con `noindex` mientras no
haya textos definitivos.

### Qué sigue sin estar activo

- **El formulario no entrega leads.** Sin `PUBLIC_LEAD_ENDPOINT` valida los
  campos y avisa de que la entrega no está conectada. No simula envíos.
- **No hay medición.** Sin `PUBLIC_GTM_ID` no se carga ningún script de
  terceros; los eventos se siguen acumulando en el `dataLayer`.
- **No hay dominio propio.** `webermedia.io` no está conectado y el DNS no se
  ha tocado.
