'use client';

import { useEffect, useRef, useState } from 'react';
import { Share2, Check } from 'lucide-react';

export default function ShareButton({ label }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  const native = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title: label, url: window.location.href });
      } catch {
        /* cancelled */
      }
    } else setOpen(false);
  };

  return (
    <div className="fr-share" ref={ref}>
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        <Share2 size={16} aria-hidden="true" /> Share
      </button>
      {open ? (
        <div className="fr-share-pop">
          <button type="button" onClick={copy}>
            {copied ? (
              <span>
                <Check size={14} style={{ display: 'inline' }} /> Link copied
              </span>
            ) : (
              'Copy link'
            )}
          </button>
          <button type="button" onClick={native}>
            Share…
          </button>
        </div>
      ) : null}
    </div>
  );
}
