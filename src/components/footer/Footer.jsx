import { Link } from 'react-router-dom';
import { TOPS } from '../../data/site';
import { useCatalog } from '../../lib/catalog';

export default function Footer() {
  const { catalog } = useCatalog();
  const skuCount = catalog ? catalog.products.length : null;
  const catCount = catalog ? catalog.cats.filter(c => !c.top || c.count > 0).length : null;
  return (
    <footer className="fr-footer" data-component="site-footer">
      <div className="fr-w">
        <div className="fr-fcols">
          <div className="fr-fbrand">
            <span className="fr-logo"><span className="fr-logo-mark">ZB</span><span className="fr-logo-wrap"><span>ZHENGBA</span><small className="fr-logo-sub">Sanitary Ware</small></span></span>
            <p>
              ZHENGBA (Wenzhou Zhengba Sanitary Ware Co., Ltd.) is a comprehensive sanitary ware enterprise founded in 2012 —
              R&amp;D, original design, production and sales of high-end space aluminium sanitary ware,
              with a closed industrial loop from aluminium raw material to finished product.
            </p>
          </div>
          <div className="fr-fcol">
            <h4>Products</h4>
            {TOPS.map(t => <Link key={t.slug} to={'/products/category/' + t.slug}>{t.label}</Link>)}
          </div>
          <div className="fr-fcol">
            <h4>Company</h4>
            <Link to="/about">About ZHENGBA</Link>
            <Link to="/quality">Quality &amp; R&amp;D</Link>
            <Link to="/showroom">Global Showroom</Link>
            <Link to="/cases">Projects</Link>
            <Link to="/news">News</Link>
          </div>
          <div className="fr-fcol">
            <h4>Support</h4>
            <Link to="/contact">Contact Us</Link>
            <Link to="/products">Product Catalog</Link>
            <Link to="/contact">Request a Quote</Link>
          </div>
        </div>
      </div>
      <div className="fr-fbar">
        <div className="fr-w fr-fbar-in">
          <span>© {new Date().getFullYear()} ZHENGBA. All rights reserved.</span>
          <span>{catCount !== null ? catCount + ' categories' : ''} · {skuCount !== null ? skuCount + ' models online' : ''} · Since 2012</span>
        </div>
      </div>
    </footer>
  );
}
