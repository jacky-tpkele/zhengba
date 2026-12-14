// Splits the full product catalogue into a lightweight list plus per-product
// detail files, so list pages, the header and the footer only download what
// they render.
//
// Source : catalog-source/products.json  (full records, 779 products)
// Output : public/data/products.json      list fields only
//          public/data/product-details/<slug>.json  detail fields per product
//
// Run by `npm run build` (prebuild) and on demand via `npm run catalog`.
// Detail fields are exactly those the product page renders: pts (spec sheet),
// desc / descList (copy) and pk (packing & delivery). Everything else stays in
// the list so filtering, related products and cards keep working unchanged.

import { readFileSync, writeFileSync, mkdirSync, rmSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC = join(ROOT, 'catalog-source/products.json');
const OUT_LIST = join(ROOT, 'public/data/products.json');
const OUT_DETAILS = join(ROOT, 'public/data/product-details');

const DETAIL_FIELDS = ['pts', 'desc', 'descList', 'pk'];

const products = JSON.parse(readFileSync(SRC, 'utf8'));

// Rebuild the detail directory from scratch so a removed product cannot leave
// an orphaned file behind.
if (existsSync(OUT_DETAILS)) rmSync(OUT_DETAILS, { recursive: true, force: true });
mkdirSync(OUT_DETAILS, { recursive: true });

const list = products.map((p) => {
  const detail = {};
  for (const f of DETAIL_FIELDS) {
    if (p[f] !== undefined) detail[f] = p[f];
  }
  writeFileSync(join(OUT_DETAILS, p.s + '.json'), JSON.stringify(detail), 'utf8');

  const rest = { ...p };
  for (const f of DETAIL_FIELDS) delete rest[f];
  return rest;
});

writeFileSync(OUT_LIST, JSON.stringify(list), 'utf8');

const kb = (p) => (JSON.stringify(p).length / 1024).toFixed(0) + 'KB';
console.log(
  `catalog: ${products.length} products — list ${kb(list)} ` +
    `(was ${kb(products)}), details split into ${products.length} files`
);
