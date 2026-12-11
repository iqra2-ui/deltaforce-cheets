import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const skipDirs = new Set(['node_modules', 'dist', '.git', '.astro']);

function walk(d, acc = []) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) {
      if (!skipDirs.has(e.name)) walk(p, acc);
    } else if (/\.(ts|astro|mjs|js|css|md|json)$/.test(e.name)) acc.push(p);
  }
  return acc;
}

const pairs = [
  ['df-map overlay-overlay', 'df-map-overlay'],
  ['products-map overlay-title', 'products-map-overlay-title'],
  ["slug: 'map overlay-predictor'", "slug: 'map-overlay-predictor'"],
  ['slug: "map overlay-predictor"', 'slug: "map-overlay-predictor"'],
  ["['/blog/map overlay', '/blog/map-overlay/']", "['/blog/radar', '/blog/map-overlay/']"],
  ["['/blog/map overlay/', '/blog/map-overlay/']", "['/blog/radar/', '/blog/map-overlay/']"],
  ['map overlay, map overlay HUD', 'map overlay and HUD helpers'],
  ['loot ESP and map overlay, map overlay HUD', 'loot ESP, map overlay, and HUD helpers'],
  ['show map overlay on the map overlay', 'show markers on the 2D map overlay'],
  ['Banks &amp; map overlay guide', 'Map overlay guide'],
  ['Banks & map overlay guide', 'Map overlay guide'],
];

let changed = 0;
for (const f of walk(path.join(root, 'src'))) {
  let t = fs.readFileSync(f, 'utf8');
  const orig = t;
  for (const [a, b] of pairs) t = t.split(a).join(b);
  if (t !== orig) {
    fs.writeFileSync(f, t);
    changed++;
    console.log('fixed', path.relative(root, f));
  }
}
console.log('files', changed);
