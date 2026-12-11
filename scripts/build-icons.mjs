/**
 * Genera favicons e imagen Open Graph a partir del isotipo y del logotipo.
 * Se ejecuta a mano (npm run icons) y deja los PNG en public/.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import sharp from 'sharp';

const map = JSON.parse(readFileSync('scripts/map-data.json', 'utf8'));
const wordmark = readFileSync('src/assets/logo/weber-media-blanco.svg', 'utf8');

/* --- Favicon: isotipo original sobre cuadrado blanco redondeado ----------- */
const faviconSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120" role="img" aria-label="Weber Media">
  <rect width="120" height="120" rx="24" fill="#FFFFFF"/>
  <path fill="#112942" d="M10.00 27.00 L24.00 27.00 L38.00 59.00 L50.00 35.00 L59.00 53.00 L39.00 93.00 Z"/>
  <path fill="#007C78" d="M56.00 27.00 L69.00 27.00 L82.00 59.00 L96.00 27.00 L110.00 27.00 L82.00 93.00 Z"/>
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

/* --- Open Graph 1200x630 --------------------------------------------------- */
const wmInner = wordmark
  .replace(/^[\s\S]*?<svg[^>]*>/, '')
  .replace(/<\/svg>\s*$/, '')
  .replace(/<title[^>]*>[\s\S]*?<\/title>/, '');

const mxPath = map.hiPaths.find((p) => p.name === 'Mexico').d;
const coPath = map.hiPaths.find((p) => p.name === 'Colombia').d;

const ogSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0A0F1C"/>
  <g stroke="#FFFFFF" stroke-opacity="0.045" stroke-width="1">
    ${Array.from({ length: 16 }, (_, i) => `<line x1="${i * 80}" y1="0" x2="${i * 80}" y2="630"/>`).join('')}
    ${Array.from({ length: 8 }, (_, i) => `<line x1="0" y1="${i * 80}" x2="1200" y2="${i * 80}"/>`).join('')}
  </g>
  <g transform="translate(760 36) scale(0.86)" opacity="0.9">
    <g fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.14)" stroke-width="0.9" stroke-linejoin="round">
      <path d="${map.basePath}"/>
    </g>
    <g fill="rgba(212,175,55,0.14)" stroke="#D4AF37" stroke-width="1.3" stroke-linejoin="round">
      <path d="${mxPath}"/>
      <path d="${coPath}"/>
    </g>
  </g>
  <rect x="0" y="0" width="1200" height="630" fill="url(#fade)"/>
  <defs>
    <linearGradient id="fade" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0.35" stop-color="#0A0F1C" stop-opacity="1"/>
      <stop offset="0.72" stop-color="#0A0F1C" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <g transform="translate(88 264) scale(0.84)">
    ${wmInner}
  </g>
  <rect x="88" y="372" width="120" height="3" fill="#D4AF37"/>
  <rect x="0" y="624" width="1200" height="6" fill="#D4AF37"/>
</svg>`;

await sharp(Buffer.from(ogSvg))
  .png({ compressionLevel: 9 })
  .toFile('public/og-image.png');

console.log('favicon.svg, apple-touch-icon.png, icon-192.png, icon-512.png, og-image.png');
