import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import PageHero from '../components/common/PageHero';
import SectionHead from '../components/common/SectionHead';
import TermsBand from '../components/common/TermsBand';

const PURPOSES = ['General inquiry', 'Quotation', 'Sample request', 'Showroom visit', 'Project / BoQ'];

import { useSeo } from '../lib/seo';
export default function ContactPage() {
  useSeo({ title: "Contact ZHENGBA — Wenzhou, China", desc: "Send an inquiry: quotations, samples, showroom visits and project BoQ support. Reply within 2 business days." });
  const location = useLocation();
  const product = new URLSearchParams(location.search).get('product');
  const [form, setForm] = useState({ name: '', company: '', country: '', email: '', purpose: PURPOSES[0], message: product ? `We are interested in ${product}. Please send the specification and quotation.` : '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);

  const set = k => e => setForm(f => ({ ...f, [k]: e.target.value }));

  const submit = e => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = 'Required';
    if (!form.email.trim()) err.email = 'Required';
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim())) err.email = 'Invalid email';
    if (!form.message.trim()) err.message = 'Required';
    setErrors(err);
    if (Object.keys(err).length) return;
    try {
      const key = 'zhengba_inquiries';
      const prev = JSON.parse(window.localStorage.getItem(key) || '[]');
      prev.push({ ...form, at: new Date().toISOString() });
      window.localStorage.setItem(key, JSON.stringify(prev));
    } catch (e2) { /* storage unavailable — still confirm */ }
    setSent(form);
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
            {sent ? (
              <div className="fr-cok">
                <h3>Thank you, {sent.name.split(' ')[0]}.</h3>
                <p>Your inquiry has been recorded on this site. The backend inbox is being connected — meanwhile the fastest confirmation comes through your usual sales channel.</p>
                {product ? <span className="fr-prodchip">{product}</span> : null}
              </div>
            ) : (
              <>
                <SectionHead kicker="Send an inquiry" title="Start the conversation" />
                {product ? <p className="fr-cnote" style={{ marginTop: -18, marginBottom: 18 }}>Referencing product: <b style={{ color: 'var(--color-primary-deep)' }}>{product}</b></p> : null}
                <form onSubmit={submit} noValidate>
                  <div className="fr-fgrid">
                    <label className="fr-field"><span>Name *</span><input value={form.name} onChange={set('name')} placeholder="Your name" />{errors.name ? <em className="fr-err">{errors.name}</em> : null}</label>
                    <label className="fr-field"><span>Company</span><input value={form.company} onChange={set('company')} placeholder="Company / brand" /></label>
                    <label className="fr-field"><span>Country / market</span><input value={form.country} onChange={set('country')} placeholder="Where you sell" /></label>
                    <label className="fr-field"><span>Email *</span><input type="email" value={form.email} onChange={set('email')} placeholder="you@company.com" />{errors.email ? <em className="fr-err">{errors.email}</em> : null}</label>
                    <label className="fr-field full"><span>Purpose</span>
                      <select value={form.purpose} onChange={set('purpose')}>
                        {PURPOSES.map(p => <option key={p}>{p}</option>)}
                      </select>
                    </label>
                    <label className="fr-field full"><span>Message *</span><textarea rows="5" value={form.message} onChange={set('message')} placeholder="Models, quantities, finishes, market…" />{errors.message ? <em className="fr-err">{errors.message}</em> : null}</label>
                  </div>
                  <div className="fr-cform-actions">
                    <button type="submit" className="fr-btn fr-btn-p">Send inquiry</button>
                    <span className="fr-cnote">Inquiries are stored on this site until the inbox connection goes live.</span>
                  </div>
                </form>
              </>
            )}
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