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
export function useSeo({ title, desc, path, image }) {
  useEffect(() => {
    if (!title) return undefined;
    document.title = title;
    if (desc) {
      upsertMeta('name', 'description', desc);
      upsertMeta('property', 'og:description', desc);
    }
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:type', 'website');
    // Always write an image, so a route that supplied a custom OG image
    // cannot leak it into the next route's social preview.
    const ogImage = image || (siteOrigin() + '/assets/images/site/hero-home-v3.webp');
    upsertMeta('property', 'og:image', ogImage);
    upsertMeta('name', 'twitter:image', ogImage);
    let link = document.querySelector('link[rel=canonical]');
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', 'canonical');
      document.head.appendChild(link);
    }
    link.setAttribute('href', siteOrigin() + (path || window.location.pathname));
    return undefined;
  }, [title, desc, path, image]);
}

/**
 * Route-scoped JSON-LD. Pass a module-level constant for `data` so the effect
 * runs once; the node is removed on unmount so stale markup never leaks into
 * the next route.
 */
export function useJsonLd(id, data) {
  useEffect(() => {
    if (!data) return undefined;
    const elId = 'ld-' + id;
    let el = document.getElementById(elId);
    if (!el) {
      el = document.createElement('script');
      el.type = 'application/ld+json';
      el.id = elId;
      document.head.appendChild(el);
    }
    el.textContent = JSON.stringify(data);
    return () => {
      const node = document.getElementById(elId);
      if (node) node.remove();
    };
  }, [id, data]);
}
