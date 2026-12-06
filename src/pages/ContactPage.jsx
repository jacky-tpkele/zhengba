import { useLocation } from 'react-router-dom';
import PageHero from '../components/common/PageHero';
import TermsBand from '../components/common/TermsBand';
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
        img="/assets/images/site/01-showroom-overview.webp"
        crumb="Contact"
      />
      <section className="fr-sec" data-component="contact-body">
        <div className="fr-w fr-cwrap">
          <div className="fr-form" data-component="inquiry-form">
            <InquiryForm
              key={product + '|' + ref + '|' + requestedPurpose}
              context={context}
              variant="page"
            />
          </div>
          <div>
            <div className="fr-info" style={{ marginBottom: 16 }}>
              <h4>WhatsApp / WeChat</h4>
              <p>To be published</p>
              <small>Business hours: Mon – Sat, 9:00 – 18:00 (GMT+8)</small>
            </div>
            <div className="fr-info" style={{ marginBottom: 16 }}>
              <h4>Email</h4>
              <p>To be published</p>
              <small>Sales, samples and certification file requests all land in the same desk.</small>
            </div>
            <div className="fr-info" style={{ marginBottom: 16 }}>
              <h4>Headquarters</h4>
              <p>Wenzhou, Zhejiang, China</p>
              <small>No. 515 Binhai 15th Road, Longwan District, Wenzhou City, Zhejiang Province, China</small>
            </div>
            <div className="fr-photo">
              <img src="/assets/images/site/factory-a-v3.webp" alt="ZHENGBA headquarters — Wenzhou, Zhejiang, China" loading="lazy" />
            </div>
          </div>
        </div>
      </section>
      <TermsBand />
    </>
  );
}
