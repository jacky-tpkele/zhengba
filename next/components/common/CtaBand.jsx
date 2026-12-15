import Link from 'next/link';
import { InquiryLink } from './Inquiry';

function Arc() {
  return (
    <svg className="fr-cta-arc" viewBox="0 0 120 24" fill="none" aria-hidden="true">
      <path d="M2 22C34 8 74 2 108 4c5 .3 9 3 10 8" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export default function CtaBand({ title, text, primary, secondary }) {
  const primaryTo = (primary && primary.to) || '/contact';
  const secondaryTo = (secondary && secondary.to) || '/products';
  // Only contact-bound CTAs open the inquiry modal. Pages that pass a custom
  // destination keep a plain link, and the URL still works as a fallback.
  const Primary = primaryTo.startsWith('/contact') ? InquiryLink : Link;

  return (
    <section className="fr-cta" data-component="cta-band">
      <div className="fr-w fr-cta-in">
        <Arc />
        <div>
          <h2>{title || 'Tell us your market'}</h2>
          <p>{text || 'Share your market and requirements with ZHENGBA — we reply within 2 business days.'}</p>
        </div>
        <div className="fr-cta-btns">
          <Primary className="fr-btn fr-btn-p" href={primaryTo}>
            {(primary && primary.label) || 'Contact Us'}
          </Primary>
          <Link className="fr-btn fr-btn-line" href={secondaryTo}>
            {(secondary && secondary.label) || 'Browse Products'}
          </Link>
        </div>
      </div>
    </section>
  );
}
