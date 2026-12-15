import Link from 'next/link';
import { TOPS } from '../../data/site';

export default function Footer({ nav }) {
  const skuCount = (nav && nav.total) || 0;
  const catCount = (nav && nav.catCount) || 0;
  return (
    <footer className="fr-footer" data-component="site-footer">
      <div className="fr-w">
        <div className="fr-fcols">
          <div className="fr-fbrand">
            <span className="fr-logo">
              <span className="fr-logo-img" role="img" aria-label="ZHENGBA" />
            </span>
            <p>
              ZHENGBA (Wenzhou Zhengba Sanitary Ware Co., Ltd.) is a comprehensive sanitary ware enterprise founded in 2012 —
              R&amp;D, original design, production and sales of high-end space aluminium sanitary ware, with a closed industrial
              loop from aluminium raw material to finished product.
            </p>
          </div>
          <div className="fr-fcol">
            <h4>Products</h4>
            {TOPS.map((t) => (
              <Link key={t.slug} href={'/products/category/' + t.slug}>
                {t.label}
              </Link>
            ))}
          </div>
          <div className="fr-fcol">
            <h4>Company</h4>
            <Link href="/about">About ZHENGBA</Link>
            <Link href="/quality">Quality &amp; R&amp;D</Link>
            <Link href="/showroom">Global Showroom</Link>
            <Link href="/cases">Projects</Link>
            <Link href="/blog">Blog</Link>
          </div>
          <div className="fr-fcol">
            <h4>Support</h4>
            <Link href="/contact">Contact Us</Link>
            <a href="tel:+8613325989777">+86 133 2598 9777</a>
            <Link href="/products">Product Catalog</Link>
            <Link href="/contact">Request a Quote</Link>
          </div>
        </div>
      </div>
      <div className="fr-fbar">
        <div className="fr-w fr-fbar-in">
          <span>© 2026 ZHENGBA. All rights reserved.</span>
          <span>
            {catCount ? catCount + ' categories' : ''} · {skuCount ? skuCount + ' models online' : ''} · Since 2012
          </span>
        </div>
      </div>
    </footer>
  );
}
