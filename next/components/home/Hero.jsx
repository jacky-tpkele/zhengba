import Link from 'next/link';
import { InquiryLink } from '../common/Inquiry';
import { STATS } from '../../data/site';

const HERO_FALLBACK = '/assets/images/site/hero-home-v3.webp';

export default function Hero({ image }) {
  return (
    <>
      <section className="fr-hero" data-component="hero-section">
        <img
          className="fr-hero-img"
          src={image || HERO_FALLBACK}
          alt="ZHENGBA space aluminium sanitary ware — basin mixers and shower systems staged in a luxury bathroom"
          fetchPriority="high"
        />
        <div className="fr-w fr-hero-in">
          <span className="fr-hero-tag">Z H E N G B A · Sanitary Ware</span>
          <h1>Minimal lines. Luxurious space.</h1>
          <p>
            High-end space aluminium sanitary ware from our own factories in Wenzhou and Guizhou — an industry closed-loop
            from raw aluminium to finished product, trusted across five continents.
          </p>
          <div className="fr-hero-btns">
            <Link className="fr-btn fr-btn-p" href="/products">
              Browse Products
            </Link>
            <InquiryLink className="fr-btn fr-btn-glass" href="/contact">
              Contact Us
            </InquiryLink>
          </div>
        </div>
      </section>
      <div className="fr-w">
        <div className="fr-stats" data-component="stats-panel">
          <div className="fr-stats-in">
            {STATS.map((s) => (
              <div key={s.s}>
                <b>{s.b}</b>
                <span>{s.s}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
