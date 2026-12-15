'use client';

import { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { X } from 'lucide-react';
import InquiryForm from './InquiryForm';

const InquiryContext = createContext(null);

export function useInquiry() {
  return useContext(InquiryContext);
}

/** Turn /contact?product=…&ref=…&purpose=… into form pre-fill context. */
export function contextFromHref(href) {
  try {
    const u = new URL(href || '', window.location.origin);
    if (u.pathname !== '/contact') return null;
    const p = u.searchParams;
    const ctx = {
      product: p.get('product') || undefined,
      ref: p.get('ref') || undefined,
      purpose: p.get('purpose') || undefined,
    };
    // A product-specific CTA should read as a quotation, not a general note.
    if (ctx.product && !ctx.purpose) ctx.purpose = 'Quotation';
    return ctx;
  } catch {
    return null;
  }
}

/**
 * Drop-in replacement for <Link href="/contact…">.
 * A plain left click opens the modal; middle-click, ctrl/shift/alt-click and
 * the real /contact URL remain available as a no-JS / new-tab fallback.
 */
export function InquiryLink({ ctx, onClick, children, href, ...rest }) {
  const inquiry = useInquiry();
  const handle = (e) => {
    if (onClick) onClick(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (!inquiry) return; // outside the provider: let the Link navigate normally
    e.preventDefault();
    inquiry.open(ctx || contextFromHref(href) || {});
  };
  return (
    <Link {...rest} href={href} onClick={handle}>
      {children}
    </Link>
  );
}

export function InquiryProvider({ children }) {
  const [state, setState] = useState(null);
  const trigger = useRef(null);
  const open = useCallback((options) => {
    trigger.current = document.activeElement;
    // A fresh key each time resets the form, including pre-filled context.
    setState({ ...(options || {}), _id: Date.now() + Math.random() });
  }, []);
  const close = useCallback(() => setState(null), []);

  return (
    <InquiryContext.Provider value={{ open, close }}>
      {children}
      {state ? <InquiryModal key={state._id} context={state} onClose={close} trigger={trigger.current} /> : null}
    </InquiryContext.Provider>
  );
}

function InquiryModal({ context, onClose, trigger }) {
  const panel = useRef(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const body = document.body;
    const prevOverflow = body.style.overflow;
    const prevPad = body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = 'hidden';
    if (scrollbar > 0) body.style.paddingRight = scrollbar + 'px';

    const focusTimer = window.setTimeout(() => {
      const el = panel.current && panel.current.querySelector('input:not([type=hidden]), textarea, select');
      if (el) {
        try {
          el.focus({ preventScroll: true });
        } catch {
          el.focus();
        }
      }
    }, 80);

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== 'Tab' || !panel.current) return;
      const nodes = panel.current.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled])'
      );
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', onKey);
      body.style.overflow = prevOverflow;
      body.style.paddingRight = prevPad;
      if (trigger && document.contains(trigger)) {
        try {
          trigger.focus({ preventScroll: true });
        } catch {
          /* detached */
        }
      }
    };
  }, [onClose, trigger]);

  const onScrimDown = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  return createPortal(
    <div className="fr-iq-scrim" onMouseDown={onScrimDown} data-component="inquiry-modal">
      <div className="fr-iq" role="dialog" aria-modal="true" aria-labelledby="fr-iq-title" ref={panel}>
        <button type="button" className="fr-iq-x" onClick={onClose} aria-label="Close inquiry form">
          <X size={19} aria-hidden="true" />
        </button>
        <div className="fr-iq-head">
          <span className="fr-shead-en">Send an inquiry</span>
          <h2 id="fr-iq-title">Tell us what you need.</h2>
          <p>Share your market and requirements — we reply within 2 business days.</p>
        </div>
        <div className="fr-iq-body">
          <InquiryForm
            context={context}
            variant="modal"
            formId="fr-iq-form"
            renderActions={false}
            onSent={() => setDone(true)}
          />
        </div>
        {!done ? (
          <div className="fr-iq-actions">
            <button type="submit" form="fr-iq-form" className="fr-btn fr-btn-p">
              Send inquiry
            </button>
            <span className="fr-cnote">Inquiries are stored on this site until the inbox connection goes live.</span>
          </div>
        ) : null}
        <div className="fr-iq-foot">
          <span>Prefer a full page?</span>
          <Link href="/contact" onClick={onClose}>
            Open the contact page →
          </Link>
        </div>
      </div>
    </div>,
    document.body
  );
}
