import { Link } from 'react-router-dom';
import { STATS } from '../../data/site';

export default function Hero({ image }) {
  return (
    <>
      <section className="fr-hero" data-component="hero-section">
        <img className="fr-hero-img" src={image || '/assets/images/placeholder.svg'} alt="" fetchPriority="high" />
        <div className="fr-w fr-hero-in">
          <span className="fr-hero-tag">ZHENGBA · Since 2004</span>
          <h1>Made with precision. Connecting homes worldwide.</h1>
          <p>
            A bathroom hardware manufacturer with 22 years of export experience. The whole water space
            — from the pipes inside the wall to the fixtures you see — ships under one brand: ZHENGBA.
          </p>
          <div className="fr-hero-btns">
            <Link className="fr-btn fr-btn-p" to="/products">Browse Products</Link>
            <Link className="fr-btn fr-btn-glass" to="/contact">Contact Us</Link>
          </div>
        </div>
      </section>
      <div className="fr-w">
        <div className="fr-stats" data-component="stats-panel">
          <div className="fr-stats-in">
            {STATS.map(s => (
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
