import { Link } from 'react-router-dom';
import { useCatalog } from '../lib/catalog';
import { TOPS, LAYERS } from '../data/site';
import Breadcrumb from '../components/common/Breadcrumb';
import SectionHead from '../components/common/SectionHead';
import CtaBand from '../components/common/CtaBand';

import { useSeo } from '../lib/seo';
export default function ProductsPage() {
  useSeo({ title: "Products — Full Catalogue | ZHENGBA Sanitary Ware", desc: "Browse the complete ZHENGBA range: faucets, valves, showers, hoses, drains, accessories and vanity cabinets." });
  const { catalog, loading } = useCatalog();
  const site = catalog ? catalog.site : {};
  const subs = catalog ? catalog.cats.filter(c => !c.top && c.count > 0) : [];
  const topsWithContent = catalog ? catalog.cats.filter(c => c.top && c.count > 0) : [];
  return (
    <>
      <section className="fr-phero has-img fr-phero-warm" data-component="page-banner">
        <img className="fr-phero-img" src={site['hero-products'] || '/assets/images/placeholder.svg'} alt="Warm beige product banner showing ZHENGBA gunmetal basin mixers, two shower systems and wall-mounted bathroom accessories" fetchpriority="high" />
        <div className="fr-w fr-phero-in">
          <h1>Products</h1>
          <p>The full ZHENGBA water-space system: three layers, from the hardware that controls water to the fixtures that finish the room.</p>
          <Breadcrumb items={[{ label: 'Products' }]} />
        </div>
      </section>

      <section className="fr-sec" data-component="product-layers">
        <div className="fr-w">
          <SectionHead kicker="Product System" title="Three layers. One water space." lead="Every ZHENGBA product belongs to one of three functional layers of the bathroom." center />
          <div className="fr-pl">
            {LAYERS.map(l => (
              <div key={l.no}>
                <span>{l.no}</span>
                <h3>{l.title}</h3>
                <ul>
                  {l.slugs.map(slug => {
                    const t = TOPS.find(x => x.slug === slug);
                    const cat = catalog ? catalog.byCatSlug(slug) : null;
                    return (
                      <li key={slug}>
                        <Link to={'/products/category/' + slug}>
                          {t ? t.label : slug}
                          <small>{cat ? cat.count + ' models' : ''}</small>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="fr-sec fr-warm" data-component="category-grid">
        <div className="fr-w">
          <SectionHead kicker="Categories" title="Browse by category" lead={loading ? 'Loading catalog…' : (catalog ? catalog.products.length + ' models across ' + (subs.length + topsWithContent.length) + ' published categories' : '')} center />
          <div className="fr-ccards">
            {TOPS.map(top => {
              const cat = catalog ? catalog.byCatSlug(top.slug) : null;
              const groupSubs = catalog ? catalog.subsOf(top.slug).filter(s => s.count > 0) : [];
              const cards = groupSubs.length ? groupSubs : [cat];
              return cards.filter(Boolean).map(c => {
                const sample = catalog ? catalog.inCat(c.slug)[0] : null;
                return (
                  <Link className="fr-ccard" key={top.slug + '-' + c.slug} to={'/products/category/' + c.slug}>
                    <div className="fr-ccard-i">
                      <img src={(sample && sample.img && sample.img[0]) || (site['banner-' + top.slug]) || '/assets/images/placeholder.svg'} alt={c.label} loading="lazy" />
                    </div>
                    <div className="fr-ccard-t">
                      <h3>{c.label}</h3>
                      <small>{c.count} models{c.slug !== top.slug ? ' · ' + top.label : ''}</small>
                    </div>
                  </Link>
                );
              });
            })}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
