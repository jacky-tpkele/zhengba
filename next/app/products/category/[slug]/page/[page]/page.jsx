import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCatalog } from '../../../../../../lib/catalog';
import { TOPS, PER_PAGE, CAT_BLURB } from '../../../../../../data/site';
import Breadcrumb from '../../../../../../components/common/Breadcrumb';
import ProductCard from '../../../../../../components/common/ProductCard';
import Pager from '../../../../../../components/common/Pager';
import CtaBand from '../../../../../../components/common/CtaBand';
import { buildMetadata } from '../../../../../../lib/seo';

export function generateStaticParams() {
  const catalog = getCatalog();
  const out = [];
  for (const c of catalog.cats) {
    const pages = Math.max(1, Math.ceil(catalog.inCat(c.slug).length / PER_PAGE));
    for (let n = 1; n <= pages; n += 1) out.push({ slug: c.slug, page: String(n) });
  }
  return out;
}

export async function generateMetadata({ params }) {
  const { slug, page } = await params;
  const cat = getCatalog().byCatSlug(slug);
  if (!cat) return buildMetadata({ title: 'Category not found | ZHENGBA', noindex: true });
  const n = Number(page) || 1;
  return buildMetadata({
    title: `${cat.label} — Page ${n} | ZHENGBA Sanitary Ware`,
    description: CAT_BLURB[cat.top ? cat.slug : cat.group],
    // Page 1 and the bare category URL render the same products, so they must
    // declare one canonical rather than competing with each other.
    path: n === 1 ? `/products/category/${slug}` : `/products/category/${slug}/page/${n}`,
  });
}

export default async function CategoryPageNumbered({ params }) {
  const { slug, page } = await params;
  const n = Math.max(1, parseInt(page, 10) || 1);
  const catalog = getCatalog();
  const cat = catalog.byCatSlug(slug);
  if (!cat) notFound();

  const top = catalog.byCatSlug(cat.group);
  const banner = top ? catalog.site['banner-' + top.slug] : null;
  const list = catalog.inCat(slug);
  const seriesItems = list.filter((p) => p.series);
  const hasSeries = seriesItems.length > 0;
  const subs = catalog.subsOf(cat.top ? cat.slug : cat.group);
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  if (n > pages) notFound();
  const items = list.slice((n - 1) * PER_PAGE, n * PER_PAGE);
  const blurb = CAT_BLURB[cat.top ? cat.slug : cat.group];

  return (
    <>
      <section className="fr-phero has-img" data-component="page-banner">
        <img
          className="fr-phero-img"
          src={banner || catalog.site['hero-products'] || '/assets/images/placeholder.svg'}
          alt={cat.label + ' — ZHENGBA product category banner'}
          fetchPriority="high"
        />
        <div className="fr-w fr-phero-in">
          <h1>{cat.label}</h1>
          <p>{blurb}</p>
          <Breadcrumb
            items={[
              { to: '/products', label: 'Products' },
              ...(!cat.top && top ? [{ to: '/products/category/' + top.slug, label: top.label }] : []),
              { label: cat.label },
            ]}
          />
        </div>
      </section>

      <section className="fr-sec fr-warm" data-component="category-listing">
        <div className="fr-w">
          <div className="fr-tabs">
            <Link href="/products">All Categories</Link>
            {TOPS.map((t) => (
              <Link
                key={t.slug}
                className={cat.slug === t.slug || (cat.group === t.slug && cat.top) ? 'on' : ''}
                href={'/products/category/' + t.slug}
              >
                {t.label}
              </Link>
            ))}
          </div>

          {hasSeries ? (
            <div className="fr-serbar" data-component="series-filter">
              {catalog.seriesList
                .filter((s) => seriesItems.some((p) => p.series === s.slug))
                .map((s) => (
                  <Link key={s.slug} href={'/collections/' + s.slug}>
                    {s.name} <span>{list.filter((p) => p.series === s.slug).length}</span>
                  </Link>
                ))}
            </div>
          ) : null}

          {subs.length ? (
            <div className="fr-pd-sub">
              <Link className={cat.top ? 'on' : ''} href={'/products/category/' + (cat.top ? cat.slug : cat.group)}>
                All
              </Link>
              {subs.map((s) => (
                <Link key={s.slug} className={cat.slug === s.slug ? 'on' : ''} href={'/products/category/' + s.slug}>
                  {s.label}
                </Link>
              ))}
            </div>
          ) : null}

          <div className="fr-pgrid">
            {items.map((p) => (
              <ProductCard key={p.s} product={p} />
            ))}
          </div>

          <Pager page={n} total={pages} base={'/products/category/' + slug} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
