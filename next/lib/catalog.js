import 'server-only';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Server-side catalogue.
 *
 * Products, categories and series are read from disk once per build and
 * cached for the whole render. Because every route is statically exported,
 * this runs at build time only — the visitor receives finished HTML and
 * never downloads a catalogue payload.
 */

const DATA_DIR = path.join(process.cwd(), 'catalog-data');

function readJson(name, fallback) {
  try {
    return JSON.parse(fs.readFileSync(path.join(DATA_DIR, name), 'utf8'));
  } catch {
    return fallback;
  }
}

let cached = null;

export function getCatalog() {
  if (cached) return cached;

  const products = readJson('products.json', []);
  const cats = readJson('categories.json', []);
  const site = readJson('sitemaps.json', {});
  const aliases = readJson('aliases.json', {});
  const seriesList = readJson('series.json', []);

  const byCatSlug = new Map(cats.map((c) => [c.slug, c]));
  const byProdSlug = new Map(products.map((p) => [p.s, p]));

  const inCatMap = new Map();
  for (const p of products) {
    if (p.c) {
      if (!inCatMap.has(p.c)) inCatMap.set(p.c, []);
      inCatMap.get(p.c).push(p);
    }
    if (!inCatMap.has(p.g)) inCatMap.set(p.g, []);
    inCatMap.get(p.g).push(p);
  }

  cached = {
    products,
    cats,
    site,
    aliases,
    seriesList,
    byCatSlug: (slug) => byCatSlug.get(slug) || null,
    byProdSlug: (slug) => byProdSlug.get(slug) || null,
    aliasOf: (slug) => aliases[slug] || null,
    seriesBySlug: (slug) => seriesList.find((s) => s.slug === slug) || null,
    inSeries: (slug) => products.filter((p) => p.series === slug),
    inCat: (slug) => inCatMap.get(slug) || [],
    subsOf: (top) => cats.filter((c) => !c.top && c.group === top),
    related(product, n) {
      const pool = product.c ? this.inCat(product.c) : this.inCat(product.g);
      const alt = pool.length > n ? pool : this.inCat(product.g);
      return alt.filter((x) => x.s !== product.s).slice(0, n);
    },
    img: (src) => src || '/assets/images/placeholder.svg',
  };

  return cached;
}

/** Every product slug, for generateStaticParams. */
export function productSlugs() {
  return getCatalog().products.map((p) => p.s);
}

/**
 * Product record with its spec sheet, description and packing merged in.
 * On the old SPA these lived in a second HTTP request; here it costs nothing
 * because the whole record is available at build time.
 */
export function getProduct(slug) {
  const catalog = getCatalog();
  const base = catalog.byProdSlug(slug);
  if (!base) return null;
  return base;
}
