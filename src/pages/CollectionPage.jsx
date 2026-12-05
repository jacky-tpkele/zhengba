import { Link, useParams } from 'react-router-dom';
import { useCatalog } from '../lib/catalog';
import { useSeo } from '../lib/seo';
import Breadcrumb from '../components/common/Breadcrumb';
import ProductCard from '../components/common/ProductCard';
import CtaBand from '../components/common/CtaBand';
import TermsBand from '../components/common/TermsBand';
import NotFoundPage from './NotFoundPage';

export default function CollectionPage() {
  const params = useParams();
  const { catalog, loading, error } = useCatalog();
  const series = catalog ? catalog.seriesBySlug(params.slug) : null;
  const items = catalog && series ? catalog.inSeries(series.slug) : [];
  useSeo({
    title: series ? series.name + ' Collection — Showers | ZHENGBA' : undefined,
    desc: series ? series.desc : undefined,
    path: '/collections/' + params.slug,
  });
  if (error) return <div className="fr-w fr-ph"><p>Failed to load catalog: {error}</p></div>;
  if (loading) return <div className="fr-w fr-ph" style={{ paddingTop: 180 }}><p>Loading…</p></div>;
  if (!series) return <NotFoundPage />;
  const cat = catalog.byCatSlug('lift-shower-sets');

  return (
    <>
      <section className="fr-phero has-img" data-component="page-banner">
        <img className="fr-phero-img" src={(catalog.site && catalog.site['banner-showers']) || '/assets/images/placeholder.svg'} alt="" fetchpriority="high" />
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
            <Link className="fr-link" to="/products/category/lift-shower-sets">Browse all Shower Columns →</Link>
          </div>
          <div className="fr-pgrid">
            {items.map(p => <ProductCard key={p.s} product={p} />)}
          </div>
          <p className="fr-coll-note">
            Not sure which grade fits your market? <Link to="/contact">Talk to our export desk</Link> —
            we help distributors build a mixed container plan across all four shower collections.
          </p>
        </div>
      </section>
      <TermsBand />
      <CtaBand />
    </>
  );
}
