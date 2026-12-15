'use client';

import { useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import mountInteractions from '../lib/interactions';

const LISTING_ROUTE = /^\/products\/category\/[^/]+(?:\/page\/\d+)?\/?$/;
const isListing = (p) => LISTING_ROUTE.test(p);
const pageOf = (p) => {
  const m = p.match(/\/page\/(\d+)\/?$/);
  return m ? Number(m[1]) : 1;
};

// The stylesheet enables smooth scrolling site-wide for in-page anchors.
// Route changes must be instantaneous, otherwise every navigation renders a
// long, visible "scrolling up" animation.
function jumpTo(top) {
  const root = document.documentElement;
  const previous = root.style.scrollBehavior;
  root.style.scrollBehavior = 'auto';
  window.scrollTo(0, Math.max(0, Math.round(top)));
  root.style.scrollBehavior = previous;
}

/**
 * Route-aware scroll behaviour.
 * - Real page navigation: jump straight to the top.
 * - Category / series / page switches inside the product listing: keep the
 *   reader in the grid instead of yanking them back to the hero banner.
 * - Browser back/forward: stay out of the way so native scroll restoration
 *   can put the reader back where they were.
 */
function ScrollManager() {
  const pathname = usePathname() || '/';
  const first = useRef(true);
  const prev = useRef({ pathname, key: pathname });

  useEffect(() => {
    const key = pathname + (typeof window !== 'undefined' ? window.location.search : '');
    const from = prev.current;
    prev.current = { pathname, key };

    if (first.current) {
      first.current = false;
      return;
    }
    if (from.key === key) return; // replay / no real navigation
    if (typeof window !== 'undefined' && window.history.state === null) return;

    if (isListing(from.pathname) && isListing(pathname)) {
      const listing = document.querySelector('[data-component="category-listing"]');
      const headerH =
        parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72;
      const anchor = listing ? listing.getBoundingClientRect().top + window.scrollY - headerH - 12 : 0;

      if (pageOf(from.pathname) !== pageOf(pathname)) {
        jumpTo(anchor); // paging: start at the first product
      } else if (window.scrollY < anchor - 24) {
        jumpTo(anchor); // still up in the hero: align to the filter bar
      }
      // already browsing the grid: do not scroll at all
    } else {
      jumpTo(0);
    }
  }, [pathname]);

  return null;
}

function Motion() {
  const pathname = usePathname();
  useEffect(() => {
    const cleanup = mountInteractions();
    return () => {
      if (cleanup) cleanup();
    };
  }, [pathname]);
  return null;
}

export default function ClientBoot() {
  return (
    <>
      <ScrollManager />
      <Motion />
    </>
  );
}
