import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCatalog } from '../../../../lib/catalog';
import { TOPS, PER_PAGE, CAT_BLURB } from '../../../../data/site';
import Breadcrumb from '../../../../components/common/Breadcrumb';
import ProductCard from '../../../../components/common/ProductCard';
import Pager from '../../../../components/common/Pager';
import CtaBand from '../../../../components/common/CtaBand';
import { buildMetadata } from '../../../../lib/seo';

export function generateStaticParams() {
  return getCatalog().cats.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const cat = getCatalog().byCatSlug(slug);
  if (!cat) return buildMetadata({ title: 'Category not found | ZHENGBA', noindex: true });
  return buildMetadata({
    title: cat.label + ' — Products | ZHENGBA Sanitary Ware',
    description: CAT_BLURB[cat.top ? cat.slug : cat.group],
    path: '/products/category/' + slug,
  });
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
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
  const items = list.slice(0, PER_PAGE);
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

          {/* Each series is browsed on its own static collection page — one
              canonical URL per range, instead of a duplicate ?series= view. */}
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

          {items.length ? (
            <div className="fr-pgrid">
              {items.map((p) => (
                <ProductCard key={p.s} product={p} />
              ))}
            </div>
          ) : (
            <div className="fr-empty">
              <h3>This category is being prepared</h3>
              <p>
                Products for this category will be published here soon. Browse the current range in the other categories.
              </p>
            </div>
          )}

          <Pager page={1} total={pages} base={'/products/category/' + slug} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
