'use client';

import { useEffect, useState } from 'react';
import PageHero from '../common/PageHero';
import TermsBand from '../common/TermsBand';
import LocatorMap from '../common/LocatorMap';
import InquiryForm, { PURPOSES } from '../common/InquiryForm';

/**
 * The contact page is the one place the URL carries form context
 * (?product=…&ref=…&purpose=…). It is read on the client so the page can stay
 * a fully static export.
 */
export default function ContactClient() {
  const [query, setQuery] = useState({ product: null, ref: null, purpose: null });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    setQuery({
      product: params.get('product'),
      ref: params.get('ref'),
      purpose: params.get('purpose'),
    });
  }, []);

  const { product, ref, requestedPurpose } = query;
  const context = {
    product: product || undefined,
    ref: ref || undefined,
    purpose: PURPOSES.includes(requestedPurpose) ? requestedPurpose : product ? 'Quotation' : undefined,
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
              <p>
                <a href="tel:+8613325989777" style={{ color: 'var(--color-primary-deep)' }}>
                  +86 133 2598 9777
                </a>
              </p>
              <small>Business hours: Mon – Sat, 9:00 – 18:00 (GMT+8)</small>
            </div>
            <div className="fr-info">
              <h4>Sales desk</h4>
              <p>Use the inquiry form</p>
              <small>
                Quotations, samples, showroom visits and project BoQs all land at the same desk. We reply within 2 business days.
              </small>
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
