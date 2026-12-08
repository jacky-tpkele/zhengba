import { useLocation } from 'react-router-dom';
import PageHero from '../components/common/PageHero';
import TermsBand from '../components/common/TermsBand';
import LocatorMap from '../components/common/LocatorMap';
import InquiryForm, { PURPOSES } from '../components/common/InquiryForm';
import { useSeo } from '../lib/seo';

export default function ContactPage() {
  useSeo({
    title: 'Contact ZHENGBA — Wenzhou, China',
    desc: 'Send an inquiry: quotations, samples, showroom visits, project BoQ and OEM/ODM programs. Reply within 2 business days.',
  });

  const params = new URLSearchParams(useLocation().search);
  const product = params.get('product');
  const ref = params.get('ref');
  const requestedPurpose = params.get('purpose');
  const context = {
    product: product || undefined,
    ref: ref || undefined,
    purpose: PURPOSES.includes(requestedPurpose) ? requestedPurpose : (product ? 'Quotation' : undefined),
  };

  return (
    <>
      <PageHero
        kicker="Contact"
        title="Let's start with your market."
        lead="Tell us where you sell and what you need. Distributors, project buyers and brand operators — we reply within 2 business days."
        img="/assets/images/site/contact-hero-global-connections.webp"
        crumb="Contact"
      />
      <section className="fr-sec" data-component="contact-body">
        <div className="fr-w fr-cwrap fr-cwrap-eq">
          <div className="fr-form" data-component="inquiry-form">
            <InquiryForm
              key={product + '|' + ref + '|' + requestedPurpose}
              context={context}
              variant="page"
            />
          </div>
          <div className="fr-cside">
            <div className="fr-info">
              <h4>Phone</h4>
              <p><a href="tel:+8613325989777" style={{ color: 'var(--color-primary-deep)' }}>+86 133 2598 9777</a></p>
              <small>Business hours: Mon – Sat, 9:00 – 18:00 (GMT+8)</small>
            </div>
            <div className="fr-info">
              <h4>Sales desk</h4>
              <p>Use the inquiry form</p>
              <small>Quotations, samples, showroom visits and project BoQs all land at the same desk. We reply within 2 business days.</small>
            </div>
            <div className="fr-info">
              <h4>Headquarters</h4>
              <p>Wenzhou, Zhejiang, China</p>
              <small>No. 515 Binhai 15th Road, Xinghai Street, Longwan District, Wenzhou, Zhejiang, China</small>
            </div>
            <LocatorMap />
          </div>
        </div>
      </section>
      <TermsBand />
    </>
  );
}
