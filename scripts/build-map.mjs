/**
 * Genera un mapa SVG de Latinoamerica a partir de Natural Earth (world-atlas).
 * Se ejecuta una sola vez en desarrollo; el resultado queda como componente
 * estatico, sin dependencias en tiempo de ejecucion.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import * as topojson from 'topojson-client';
import { geoMercator, geoPath, geoCentroid } from 'd3-geo';

const require = createRequire(import.meta.url);
const world = JSON.parse(
  readFileSync(require.resolve('world-atlas/countries-110m.json'), 'utf8')
);

const countries = topojson.feature(world, world.objects.countries);

const LATAM = new Set([
  'Mexico', 'Guatemala', 'Belize', 'Honduras', 'El Salvador', 'Nicaragua',
  'Costa Rica', 'Panama', 'Colombia', 'Venezuela', 'Guyana', 'Suriname',
  'Ecuador', 'Peru', 'Bolivia', 'Brazil', 'Paraguay', 'Chile', 'Argentina',
  'Uruguay', 'Cuba', 'Dominican Republic', 'Haiti', 'Jamaica', 'Puerto Rico',
]);
const HIGHLIGHT = new Set(['Mexico', 'Colombia']);

const selected = countries.features.filter((f) => LATAM.has(f.properties.name));
const missing = [...LATAM].filter(
  (n) => !selected.some((f) => f.properties.name === n)
);
if (missing.length) console.warn('Sin coincidencia:', missing.join(', '));

const W = 460;
const H = 620;
const collection = { type: 'FeatureCollection', features: selected };

const projection = geoMercator().fitExtent([[14, 14], [W - 14, H - 14]], collection);
const path = geoPath(projection);

const base = selected.filter((f) => !HIGHLIGHT.has(f.properties.name));
const hi = selected.filter((f) => HIGHLIGHT.has(f.properties.name));

const round = (d) => d.replace(/(-?\d+)\.\d+/g, (m, i) => i);
const basePath = round(path(({ type: 'FeatureCollection', features: base })));
const hiPaths = hi.map((f) => ({
  name: f.properties.name,
  d: round(path(f)),
  centroid: projection(geoCentroid(f)).map((n) => Math.round(n * 10) / 10),
}));

writeFileSync(
  'scripts/map-data.json',
  JSON.stringify({ width: W, height: H, basePath, hiPaths }, null, 2)
);
console.log('width', W, 'height', H);
console.log('base path chars', basePath.length);
hiPaths.forEach((p) => console.log(p.name, 'centroid', p.centroid, 'chars', p.d.length));
