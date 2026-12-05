import { Link, useParams, useSearchParams } from 'react-router-dom';
import { useCatalog } from '../lib/catalog';
import { TOPS, PER_PAGE, CAT_BLURB } from '../data/site';
import Breadcrumb from '../components/common/Breadcrumb';
import ProductCard from '../components/common/ProductCard';
import Pager from '../components/common/Pager';
import CtaBand from '../components/common/CtaBand';
import NotFoundPage from './NotFoundPage';
import { useSeo } from '../lib/seo';

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug;
  const [sparams] = useSearchParams();
  const seriesF = sparams.get('series') || '';
  const page = Math.max(1, parseInt(params.page || '1', 10) || 1);
  const { catalog, loading, error } = useCatalog();
  const cat = catalog ? catalog.byCatSlug(slug) : null;
  useSeo({
    title: cat ? cat.label + ' — Products | ZHENGBA Sanitary Ware' : undefined,
    desc: cat ? CAT_BLURB[cat.top ? cat.slug : cat.group] : undefined,
    path: '/products/category/' + slug,
  });
  if (error) return <div className="fr-w fr-ph"><p>Failed to load catalog: {error}</p></div>;
  if (catalog && !cat) return <NotFoundPage />;
  const top = cat ? catalog.byCatSlug(cat.group) : null;
  const banner = catalog && top ? catalog.site['banner-' + top.slug] : null;
  const rawList = catalog ? catalog.inCat(slug) : [];
  const seriesItems = rawList.filter(p => p.series);
  const hasSeries = seriesItems.length > 0;
  const list = seriesF ? rawList.filter(p => p.series === seriesF) : rawList;
  const base0 = '/products/category/' + slug;
  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const items = list.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const subs = catalog && cat ? catalog.subsOf(cat.top ? cat.slug : cat.group) : [];

  return (
    <>
      <section className="fr-phero has-img" data-component="page-banner">
        <img className="fr-phero-img" src={banner || (catalog && catalog.site['hero-products']) || '/assets/images/placeholder.svg'} alt="" fetchpriority="high" />
        <div className="fr-w fr-phero-in">
          <h1>{cat ? cat.label : 'Category'}</h1>
          <p>{cat ? CAT_BLURB[cat.top ? cat.slug : cat.group] : ''}</p>
          <Breadcrumb
            items={[
              { to: '/products', label: 'Products' },
              ...(cat && !cat.top && top ? [{ to: '/products/category/' + top.slug, label: top.label }] : []),
              { label: cat ? cat.label : slug },
            ]}
          />
        </div>
      </section>

      <section className="fr-sec fr-warm" data-component="category-listing">
        <div className="fr-w">
          <div className="fr-tabs">
            <Link to="/products">All Categories</Link>
            {TOPS.map(t => (
              <Link key={t.slug} className={cat && (cat.slug === t.slug || cat.group === t.slug && cat.top) ? 'on' : ''} to={'/products/category/' + t.slug}>{t.label}</Link>
            ))}
          </div>
          {hasSeries ? (
            <div className="fr-serbar" data-component="series-filter">
              <Link className={seriesF === '' ? 'on' : ''} to={base0}>All series</Link>
              {catalog.seriesList.filter(s => seriesItems.some(p => p.series === s.slug)).map(s => (
                <Link key={s.slug} className={seriesF === s.slug ? 'on' : ''} to={base0 + '?series=' + s.slug}>{s.name} <span>{rawList.filter(p => p.series === s.slug).length}</span></Link>
              ))}
            </div>
          ) : null}
          {subs.length ? (
            <div className="fr-pd-sub">
              <Link className={cat && cat.top ? 'on' : ''} to={'/products/category/' + (cat ? (cat.top ? cat.slug : cat.group) : '')}>All</Link>
              {subs.map(s => (
                <Link key={s.slug} className={cat && cat.slug === s.slug ? 'on' : ''} to={'/products/category/' + s.slug}>{s.label}</Link>
              ))}
            </div>
          ) : null}

          {loading ? <div className="fr-empty"><h3>Loading products…</h3></div> : items.length ? (
            <div className="fr-pgrid">
              {items.map(p => <ProductCard key={p.s} product={p} />)}
            </div>
          ) : (
            <div className="fr-empty">
              <h3>This category is being prepared</h3>
              <p>Products for this category will be published here soon. Browse the current range in the other categories.</p>
            </div>
          )}

          <Pager page={page} total={pages} base={'/products/category/' + slug} query={seriesF ? '?series=' + seriesF : ''} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
