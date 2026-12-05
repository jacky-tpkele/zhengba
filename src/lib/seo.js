import { useEffect } from 'react';

const SITE_FALLBACK = 'https://REPLACE-WITH-YOUR-DOMAIN';

export function siteOrigin() {
  const h = typeof window !== 'undefined' ? window.location.hostname : '';
  return h && h !== 'localhost' && !/^127\./.test(h) ? window.location.origin : SITE_FALLBACK;
}

function upsertMeta(attr, key, content) {
  const sel = 'meta[' + attr + '=' + String.fromCharCode(34) + key + String.fromCharCode(34) + ']';
  let el = document.querySelector(sel);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

/**
 * Per-route SEO: title, meta description, OG, canonical.
 */
export function useSeo({ title, desc, path }) {
  useEffect(() => {
    if (!title) return undefined;
    document.title = title;
    if (desc) {
      upsertMeta('name', 'description', desc);
      upsertMeta('property', 'og:description', desc);
    }
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:type', 'website');
    let link = document.querySelector('link[rel=canonical]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', siteOrigin() + (path || window.location.pathname));
    return undefined;
  }, [title, desc, path]);
}
