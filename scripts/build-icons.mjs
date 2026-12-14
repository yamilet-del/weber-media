/**
 * Genera favicons, imagen Open Graph y el avatar cuadrado a partir del logo.
 * Se ejecuta a mano (npm run build:icons) y deja los PNG en public/ y brand/.
 *
 * Identidad: Opcion 3 "Sello", aprobada por el cliente el 14/12/2026.
 */
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import sharp from 'sharp';

const map = JSON.parse(readFileSync('scripts/map-data.json', 'utf8'));
const wordmark = readFileSync('src/assets/logo/weber-media.svg', 'utf8');

const BG = '#0A0F1C';
const GOLD = '#D4AF37';
const AMBER = '#F59E0B';
const WHITE = '#FFFFFF';

/* El monograma del sello en coordenadas del SVG original (caja 144, marco 18..126). */
const MONOGRAM = `
    <path d="M35 44 L49 98 L72 61 L94 98 L109 44" fill="none" stroke="${WHITE}" stroke-width="9" stroke-linejoin="miter"/>
    <path d="M49 47 L72 72 L95 47" fill="none" stroke="${AMBER}" stroke-width="7" stroke-linecap="square"/>`;

/**
 * Dibuja el sello dentro de un cuadrado de `size`, con el marco ocupando
 * `ratio` del lado. El marco se redibuja aparte (no se escala el del original)
 * para controlar el grosor: a 16 px un trazo escalado desaparece.
 */
function seal(size, ratio, radiusRatio, strokeRatio) {
  const side = size * ratio;
  const x = (size - side) / 2;
  const k = side / 108;
  const t = x - 18 * k;
  return `  <rect x="${x}" y="${x}" width="${side}" height="${side}" rx="${side * radiusRatio}" fill="none" stroke="${GOLD}" stroke-width="${side * strokeRatio}"/>
  <g transform="translate(${t} ${t}) scale(${k})">${MONOGRAM}
  </g>`;
}

/* --- Favicon: el sello a sangre, con marco engrosado para que lea a 16 px --- */
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120" role="img" aria-label="Weber Media">
  <rect width="120" height="120" rx="24" fill="${BG}"/>
${seal(120, 0.84, 0.17, 0.062)}
</svg>`;
writeFileSync('public/favicon.svg', faviconSvg);

const iconBuf = Buffer.from(faviconSvg);
for (const size of [180, 192, 512]) {
  const name = size === 180 ? 'apple-touch-icon.png' : `icon-${size}.png`;
  await sharp(iconBuf, { density: 400 })
    .resize(size, size)
    .png({ compressionLevel: 9 })
    .toFile(`public/${name}`);
}

/* --- Avatar cuadrado para WhatsApp Business y firma de correo --------------
   WhatsApp recorta la foto de perfil en circulo. Un cuadrado inscrito en ese
   circulo mide lado/raiz(2) = 70% de la imagen, asi que el marco del sello va
   al 70%: ni WhatsApp le corta las esquinas ni se ve flotando en el cuadrado. */
mkdirSync('brand', { recursive: true });
const avatarSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024" role="img" aria-label="Weber Media">
  <rect width="1024" height="1024" fill="${BG}"/>
${seal(1024, 0.7, 0.111, 0.037)}
</svg>`;
await sharp(Buffer.from(avatarSvg), { density: 300 })
  .png({ compressionLevel: 9 })
  .toFile('brand/weber-media-avatar-1024.png');
await sharp(Buffer.from(avatarSvg), { density: 300 })
  .flatten({ background: BG })
  .jpeg({ quality: 92 })
  .toFile('brand/weber-media-avatar-1024.jpg');

/* --- Open Graph 1200x630 --------------------------------------------------- */
const wmInner = wordmark
  .replace(/^[\s\S]*?<svg[^>]*>/, '')
  .replace(/<\/svg>\s*$/, '')
  .replace(/<title[^>]*>[\s\S]*?<\/title>/, '');

const mxPath = map.hiPaths.find((p) => p.name === 'Mexico').d;
const coPath = map.hiPaths.find((p) => p.name === 'Colombia').d;

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="${BG}"/>
  <g stroke="${WHITE}" stroke-opacity="0.045" stroke-width="1">
    ${Array.from({ length: 16 }, (_, i) => `<line x1="${i * 80}" y1="0" x2="${i * 80}" y2="630"/>`).join('')}
    ${Array.from({ length: 8 }, (_, i) => `<line x1="0" y1="${i * 80}" x2="1200" y2="${i * 80}"/>`).join('')}
  </g>
  <g transform="translate(760 36) scale(0.86)" opacity="0.9">
    <g fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.14)" stroke-width="0.9" stroke-linejoin="round">
      <path d="${map.basePath}"/>
    </g>
    <g fill="rgba(212,175,55,0.14)" stroke="${GOLD}" stroke-width="1.3" stroke-linejoin="round">
      <path d="${mxPath}"/>
      <path d="${coPath}"/>
    </g>
  </g>
  <rect x="0" y="0" width="1200" height="630" fill="url(#fade)"/>
  <defs>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0.35" stop-color="${BG}" stop-opacity="1"/>
      <stop offset="0.72" stop-color="${BG}" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <g transform="translate(103 276) scale(0.94)">
    ${wmInner}
  </g>
  <rect x="103" y="372" width="120" height="3" fill="${GOLD}"/>
</svg>`;

await sharp(Buffer.from(ogSvg))
  .png({ compressionLevel: 9 })
  .toFile('public/og-image.png');

console.log(
  'favicon.svg, apple-touch-icon.png, icon-192.png, icon-512.png, og-image.png,',
  'brand/weber-media-avatar-1024.png, brand/weber-media-avatar-1024.jpg',
);
