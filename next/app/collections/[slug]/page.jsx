import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCatalog } from '../../../lib/catalog';
import Breadcrumb from '../../../components/common/Breadcrumb';
import ProductCard from '../../../components/common/ProductCard';
import CtaBand from '../../../components/common/CtaBand';
import TermsBand from '../../../components/common/TermsBand';
import { buildMetadata } from '../../../lib/seo';

export function generateStaticParams() {
  return getCatalog().seriesList.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const series = getCatalog().seriesBySlug(slug);
  if (!series) return buildMetadata({ title: 'Collection not found | ZHENGBA', noindex: true });
  return buildMetadata({
    title: series.name + ' Collection — Showers | ZHENGBA',
    description: series.desc,
    path: '/collections/' + slug,
  });
}

export default async function CollectionPage({ params }) {
  const { slug } = await params;
  const catalog = getCatalog();
  const series = catalog.seriesBySlug(slug);
  if (!series) notFound();
  const items = catalog.inSeries(series.slug);

  return (
    <>
      <section className="fr-phero has-img" data-component="page-banner">
        <img
          className="fr-phero-img"
          src={catalog.site['banner-showers'] || '/assets/images/placeholder.svg'}
          alt={series.name + ' — ZHENGBA shower collection'}
          fetchPriority="high"
        />
        <div className="fr-w fr-phero-in">
          <span className="fr-shead-en">Collection</span>
          <h1>{series.en}</h1>
          <p>{series.desc}</p>
          <Breadcrumb items={[{ to: '/products', label: 'Products' }, { label: series.name + ' Collection' }]} />
        </div>
      </section>
      <section className="fr-sec" data-component="collection-grid">
        <div className="fr-w">
          <div className="fr-coll-meta">
            <span>{items.length} models in this collection</span>
            <Link className="fr-link" href="/products/category/lift-shower-sets">
              Browse all Shower Columns →
            </Link>
          </div>
          <div className="fr-pgrid">
            {items.map((p) => (
              <ProductCard key={p.s} product={p} />
            ))}
          </div>
          <p className="fr-coll-note">
            Not sure which grade fits your market? <Link href="/contact">Talk to our export desk</Link> — we help distributors
            build a mixed container plan across all four shower collections.
          </p>
        </div>
      </section>
      <TermsBand />
      <CtaBand />
    </>
  );
}
