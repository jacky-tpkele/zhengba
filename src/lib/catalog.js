import { useEffect, useState } from 'react';

let cache = null;

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to load ${url}`);
  return res.json();
}

// Detail fields (spec sheet, copy, packing) are split out of the list into
// per-product files so list pages do not pay for them. Loaded on demand by
// the product page; cached so a back/forward visit is instant.
const detailCache = new Map();
export async function loadProductDetail(slug) {
  if (detailCache.has(slug)) return detailCache.get(slug);
  const data = await fetchJson('/data/product-details/' + slug + '.json').catch(() => ({}));
  detailCache.set(slug, data);
  return data;
}

export async function loadCatalog() {
  if (cache) return cache;
  const [list, cats, site] = await Promise.all([
    fetchJson('/data/products.json'),
    fetchJson('/data/categories.json'),
    fetchJson('/data/sitemaps.json'),
  ]);
  const aliases = await fetchJson('/data/aliases.json').catch(() => ({}));
  const seriesList = await fetchJson('/data/series.json').catch(() => []);
  const byCatSlug = new Map(cats.map(c => [c.slug, c]));
  const byProdSlug = new Map(list.map(p => [p.s, p]));
  const inCat = new Map();
  for (const p of list) {
    if (p.c) {
      if (!inCat.has(p.c)) inCat.set(p.c, []);
      inCat.get(p.c).push(p);
    }
    if (!inCat.has(p.g)) inCat.set(p.g, []);
    inCat.get(p.g).push(p);
  }
  cache = {
    products: list,
    cats,
    site,
    byCatSlug: s => byCatSlug.get(s),
    catLabel: s => (byCatSlug.get(s) ? byCatSlug.get(s).label : null),
    byProdSlug: s => byProdSlug.get(s),
    aliasOf: s => (aliases && aliases[s]) || null,
    seriesList,
    seriesBySlug: sl => seriesList.find(s => s.slug === sl) || null,
    inSeries: sl => list.filter(p => p.series === sl),
    inCat: s => inCat.get(s) || [],
    subsOf: top => cats.filter(c => !c.top && c.group === top),
    related(p, n) {
      const pool = p.c ? this.inCat(p.c) : this.inCat(p.g);
      const alt = pool.length > n ? pool : this.inCat(p.g);
      return alt.filter(x => x.s !== p.s).slice(0, n);
    },
    img(path) { return path || '/assets/images/placeholder.svg'; },
  };
  return cache;
}

export function useCatalog() {
  const [catalog, setCatalog] = useState(cache);
  const [error, setError] = useState(null);
  useEffect(() => {
    let on = true;
    if (!catalog) {
      loadCatalog().then(c => { if (on) setCatalog(c); }, e => { if (on) setError(e.message); });
    }
    return () => { on = false; };
  }, [catalog]);
  return { catalog, error, loading: !catalog && !error };
}
