'use client';

import { useState } from 'react';
import SectionHead from './SectionHead';
import { supabase } from '../../lib/supabase';

export const PURPOSES = ['General inquiry', 'Quotation', 'Sample request', 'Showroom visit', 'Project / BoQ', 'OEM / ODM program'];
export const PROJECT_PURPOSES = ['Project / BoQ', 'OEM / ODM program'];
export const PROJECT_TYPES = ['Hospitality', 'Residential', 'Retail / distribution', 'OEM / ODM program', 'Other'];

const STORAGE_KEY = 'zhengba_inquiries';

/** Pre-fill the form from the CTA that opened it. */
function initialForm(context) {
  const purpose = PURPOSES.includes(context.purpose) ? context.purpose : PURPOSES[0];
  const model = (context.product || '').match(/ZB[A-Za-z0-9\-/]+/)?.[0] || '';
  return {
    name: '',
    company: '',
    country: '',
    email: '',
    purpose,
    projectType: '',
    model,
    quantity: '',
    delivery: '',
    message:
      (context.ref ? 'Regarding: ' + context.ref + '. ' : '') +
      (context.product ? 'We are interested in ' + context.product + '. Please send the specification and quotation.' : ''),
  };
}

/**
 * The single inquiry form used by both /contact and the site-wide modal.
 * `context` carries { product, ref, purpose } from the originating CTA.
 * `variant` is 'page' (full contact page) or 'modal' (compact dialog).
 */
export default function InquiryForm({ context = {}, variant = 'page', formId, renderActions = true, onSent }) {
  const [form, setForm] = useState(() => initialForm(context));
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(null);

  const isProject = PROJECT_PURPOSES.includes(form.purpose);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    const err = {};
    if (!form.name.trim()) err.name = 'Required';
    if (!form.email.trim()) err.email = 'Required';
    else if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email.trim())) err.email = 'Invalid email';
    if (!form.message.trim()) err.message = 'Required';
    setErrors(err);
    if (Object.keys(err).length) return;

    const payload = { ...form, source: variant, submitted_at: new Date().toISOString() };

    if (supabase) {
      await supabase.from('inquiries').insert([{ data: payload }]);
    }

    try {
      const prev = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '[]');
      prev.push(payload);
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prev));
    } catch {
      /* storage unavailable */
    }

    setSent(form);
    if (onSent) onSent();
  };

  const chips = (
    <>
      {context.product ? (
        <p className="fr-cnote fr-iq-ref">
          Referencing product: <b>{context.product}</b>
        </p>
      ) : null}
      {context.ref ? (
        <p className="fr-cnote fr-iq-ref">
          Referencing: <b>{context.ref}</b>
        </p>
      ) : null}
    </>
  );

  if (sent) {
    return (
      <div className="fr-cok">
        <h3>Thank you, {sent.name.split(' ')[0]}.</h3>
        <p>Your inquiry has been received. We will reply within 2 business days.</p>
        {context.product ? <span className="fr-prodchip">{context.product}</span> : null}
        {context.ref ? <span className="fr-prodchip">{context.ref}</span> : null}
      </div>
    );
  }

  return (
    <>
      {variant === 'page' ? <SectionHead kicker="Send an inquiry" title="Start the conversation" /> : null}
      {chips}
      <form onSubmit={submit} noValidate id={formId} data-component="inquiry-form-fields">
        <div className="fr-fgrid">
          <label className="fr-field">
            <span>Name *</span>
            <input value={form.name} onChange={set('name')} placeholder="Your name" />
            {errors.name ? <em className="fr-err">{errors.name}</em> : null}
          </label>
          <label className="fr-field">
            <span>Company</span>
            <input value={form.company} onChange={set('company')} placeholder="Company / brand" />
          </label>
          <label className="fr-field">
            <span>Country / market</span>
            <input value={form.country} onChange={set('country')} placeholder="Where you sell" />
          </label>
          <label className="fr-field">
            <span>Email *</span>
            <input type="email" value={form.email} onChange={set('email')} placeholder="you@company.com" />
            {errors.email ? <em className="fr-err">{errors.email}</em> : null}
          </label>
          <label className="fr-field full">
            <span>Purpose</span>
            <select value={form.purpose} onChange={set('purpose')}>
              {PURPOSES.map((p) => (
                <option key={p}>{p}</option>
              ))}
            </select>
          </label>
        </div>

        {isProject ? (
          <fieldset className="fr-pr-fset">
            <legend>
              Project details <small>optional</small>
            </legend>
            <div className="fr-fgrid">
              <label className="fr-field">
                <span>Project type</span>
                <select value={form.projectType} onChange={set('projectType')}>
                  <option value="">Select…</option>
                  {PROJECT_TYPES.map((t) => (
                    <option key={t}>{t}</option>
                  ))}
                </select>
              </label>
              <label className="fr-field">
                <span>Model / SKU</span>
                <input value={form.model} onChange={set('model')} placeholder="e.g. ZB4326" />
              </label>
              <label className="fr-field">
                <span>Estimated quantity</span>
                <input value={form.quantity} onChange={set('quantity')} placeholder="Units or rooms" />
              </label>
              <label className="fr-field">
                <span>Target delivery</span>
                <input value={form.delivery} onChange={set('delivery')} placeholder="Month / year" />
              </label>
            </div>
            <p className="fr-cnote">
              Drawings and specification files cannot be attached here yet — share them through your usual sales channel after
              submitting.
            </p>
          </fieldset>
        ) : null}

        <div className="fr-fgrid" style={{ marginTop: 20 }}>
          <label className="fr-field full">
            <span>Message *</span>
            <textarea
              rows={variant === 'modal' ? 4 : 5}
              value={form.message}
              onChange={set('message')}
              placeholder="Models, quantities, finishes, market…"
            />
            {errors.message ? <em className="fr-err">{errors.message}</em> : null}
          </label>
        </div>
        {renderActions ? (
          <div className="fr-cform-actions">
            <button type="submit" className="fr-btn fr-btn-p">
              Send inquiry
            </button>
            <span className="fr-cnote">Inquiries are stored on this site until the inbox connection goes live.</span>
          </div>
        ) : null}
      </form>
    </>
  );
}
