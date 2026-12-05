import { Link } from 'react-router-dom';
import SectionHead from '../common/SectionHead';
import { TOPS } from '../../data/site';

export default function ProductTiles({ site, catalog }) {
  return (
    <section className="fr-sec fr-warm" data-component="product-tiles">
      <div className="fr-w">
        <SectionHead
          kicker="Products"
          title="A Full Range for Every Water Space"
          lead="From the pipes in the wall to the fixtures you see, sourced through one window."
          center
        />
        <div className="fr-tiles">
          {TOPS.map(t => {
            const cat = catalog ? catalog.byCatSlug(t.slug) : null;
            return (
              <Link className="fr-tile" key={t.slug} to={'/products/category/' + t.slug}>
                <img src={(site && site['tile-' + t.slug]) || '/assets/images/placeholder.svg'} alt={t.label} loading="lazy" />
                <div className="fr-tile-t">
                  <h3>{t.label}</h3>
                  {cat ? <small>{cat.count} models</small> : null}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
