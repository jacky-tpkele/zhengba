// Generates public/sitemap.xml from the catalog and blog data at build time.
//
// Run automatically by `npm run build` (prebuild) and on demand via
// `npm run sitemap`. Emits one timestamp for the whole run, taken from the
// build clock, so <lastmod> tracks when the site actually shipped instead of
// pointing at a hand-typed date that silently goes stale.
//
// Only URLs backed by a real route are written: pages App.jsx can render and
// vercel.json rewrites to index.html. Adding a route means adding it here.

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const ORIGIN = 'https://www.zheng-ba.com';

const readJson = (rel) => JSON.parse(readFileSync(join(ROOT, rel), 'utf8'));

// Blog content is an ES module with no imports; evaluate it in isolation so
// the generator reads the same source of truth the pages do.
async function loadBlog() {
  const mod = await import(new URL('../src/data/blog.js', import.meta.url).href);
  return mod;
}

const today = new Date().toISOString().slice(0, 10);

const entries = [];
const add = (loc, changefreq, priority, lastmod = today) =>
  entries.push({ loc: ORIGIN + loc, changefreq, priority, lastmod });

// Static pages, in the order they matter.
add('/', 'weekly', '1.0');
add('/products', 'weekly', '0.9');
add('/about', 'monthly', '0.7');
add('/quality', 'monthly', '0.6');
add('/showroom', 'monthly', '0.6');
add('/cases', 'monthly', '0.7');
add('/blog', 'weekly', '0.8');
add('/contact', 'monthly', '0.6');

// Categories, from the same file the listing pages read.
const categories = readJson('public/data/categories.json');
for (const c of categories) {
  add('/products/category/' + c.slug, 'monthly', c.top ? '0.8' : '0.7');
}

// Series collections.
const series = readJson('public/data/series.json');
for (const s of series) {
  add('/collections/' + s.slug, 'monthly', '0.7');
}

// Products. The full records live in catalog-source/; public/data/products.json
// is the generated list, but either works for slugs. Read the source so the
// sitemap does not depend on the build order.
const products = readJson('catalog-source/products.json');
for (const p of products) {
  add('/products/' + p.s, 'monthly', '0.7');
}

// Blog: categories, then posts dated by their publication date.
const blog = await loadBlog();
for (const c of blog.BLOG_CATEGORIES || []) {
  const slug = c.slug || c.key;
  if (slug) add('/blog/category/' + slug, 'weekly', '0.6');
}
for (const post of blog.POSTS || []) {
  add('/blog/' + post.slug, 'monthly', '0.6', post.date || today);
}

// Dedupe defensively: a slug listed twice would otherwise produce a
// duplicate <loc>, which Search Console reports as an error.
const seen = new Set();
const unique = entries.filter((e) => {
  if (seen.has(e.loc)) return false;
  seen.add(e.loc);
  return true;
});

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&apos;');

const body = unique
  .map(
    (e) =>
      '  <url><loc>' + esc(e.loc) + '</loc>' +
      '<lastmod>' + e.lastmod + '</lastmod>' +
      '<changefreq>' + e.changefreq + '</changefreq>' +
      '<priority>' + e.priority + '</priority></url>'
  )
  .join('\n');

const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  body + '\n</urlset>\n';

writeFileSync(join(ROOT, 'public/sitemap.xml'), xml, 'utf8');

const dupes = entries.length - unique.length;
console.log(
  `sitemap.xml: ${unique.length} URLs` +
    (dupes ? ` (dropped ${dupes} duplicate${dupes === 1 ? '' : 's'})` : '') +
    ` — products ${products.length}, categories ${categories.length}, ` +
    `collections ${series.length}, posts ${(blog.POSTS || []).length}`
);
