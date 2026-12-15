import { getCatalog } from '../lib/catalog';
import { POSTS, BLOG_CATEGORIES } from '../data/blog';
import { PER_PAGE } from '../data/site';
import { SITE_ORIGIN } from '../lib/seo';

// Required for metadata routes under `output: 'export'`.
export const dynamic = 'force-static';

/**
 * Build-time sitemap. Generated from the same data the pages render from, so
 * it can never drift from what the site actually publishes.
 */
export default function sitemap() {
  const catalog = getCatalog();
  const today = new Date().toISOString().slice(0, 10);
  const entries = new Map();

  const add = (path, lastmod, priority, changefreq) => {
    const url = SITE_ORIGIN + path;
    if (entries.has(url)) return;
    entries.set(url, { url, lastModified: lastmod, changeFrequency: changefreq, priority });
  };

  // Static pages
  add('/', today, 1.0, 'weekly');
  add('/products', today, 0.9, 'weekly');
  add('/about', today, 0.7, 'monthly');
  add('/quality', today, 0.7, 'monthly');
  add('/showroom', today, 0.6, 'monthly');
  add('/cases', today, 0.8, 'monthly');
  add('/blog', today, 0.7, 'weekly');
  add('/contact', today, 0.8, 'yearly');

  // Product categories, including their paginated views
  for (const c of catalog.cats) {
    add('/products/category/' + c.slug, today, 0.8, 'weekly');
    const pages = Math.max(1, Math.ceil(catalog.inCat(c.slug).length / PER_PAGE));
    for (let n = 2; n <= pages; n += 1) {
      add(`/products/category/${c.slug}/page/${n}`, today, 0.5, 'weekly');
    }
  }

  // Product detail pages
  for (const p of catalog.products) {
    add('/products/' + p.s, today, 0.7, 'monthly');
  }

  // Collections
  for (const s of catalog.seriesList) {
    add('/collections/' + s.slug, today, 0.7, 'monthly');
  }

  // Blog
  for (const c of BLOG_CATEGORIES) add('/blog/category/' + c.slug, today, 0.5, 'monthly');
  for (const post of POSTS) add('/blog/' + post.slug, post.date, 0.6, 'monthly');

  return Array.from(entries.values());
}
