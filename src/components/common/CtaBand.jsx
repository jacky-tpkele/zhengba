import { Link } from 'react-router-dom';

function Arc() {
  return (
    <svg className="fr-cta-arc" viewBox="0 0 120 24" fill="none" aria-hidden="true">
      <path d="M2 22C34 8 74 2 108 4c5 .3 9 3 10 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export default function CtaBand() {
  return (
    <section className="fr-cta" data-component="cta-band">
      <div className="fr-w fr-cta-in">
        <Arc />
        <div>
          <h2>Tell us your market</h2>
          <p>Share your market and requirements with ZHENGBA — we reply within 2 business days.</p>
        </div>
        <div className="fr-cta-btns">
          <Link className="fr-btn fr-btn-p" to="/contact">Contact Us</Link>
          <Link className="fr-btn fr-btn-line" to="/products">Browse Products</Link>
        </div>
      </div>
    </section>
  );
}
