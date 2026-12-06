/**
 * Site-wide motion layer.
 *
 * Adds progressive enhancement only — if JavaScript is disabled or the user
 * prefers reduced motion, the page remains fully readable and usable.
 *
 * - Scroll reveal with light stagger
 * - Number count-up for the stat bands
 * - Header scroll-progress hairline
 * - Subtle hero parallax + pointer-follow warmth
 * - Magnetic buttons on fine-pointer devices
 */

const REVEAL_SELECTOR = [
  '.fr-shead',
  '.fr-pcard', '.fr-ccard', '.fr-tile', '.fr-cert', '.fr-step',
  '.fr-info', '.fr-case', '.fr-chap', '.fr-test', '.fr-terms-item', '.fr-nrow',
  '.fr-about-pic', '.fr-about-txt', '.fr-one-pic', '.fr-one-txt',
  '.fr-photo', '.fr-show-pic', '.fr-press', '.fr-news-l',
  '.fr-loop-row', '.fr-q-in > *', '.fr-stats-in > div', '.fr-cta-in > div',
  '.fr-lead-in', '.fr-coll-meta', '.fr-pgrid', '.fr-dt-top > *',
  '.fr-dt-more > *', '.fr-seg > *', '.fr-gallery > *', '.fr-gallery-2 > *',
].join(',');

const COUNT_SELECTOR = '.fr-stats-in b, .fr-q-nums b';

const prefersReduced = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function mountInteractions() {
  const reduced = prefersReduced();
  const cleanups = [];
  let observer = null;

  /* ---------------- Intersection observer ---------------- */
  if (!reduced && 'IntersectionObserver' in window) {
    observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const el = entry.target;
        if (el.dataset.countTarget) animateCount(el);
        el.classList.add('is-in');
        observer.unobserve(el);
      }
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    cleanups.push(() => observer.disconnect());
  }

  // Manual viewport check as a safety net — some embedded browsers and
  // headless capture never fire IntersectionObserver callbacks.
  function revealIfVisible(el) {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
      if (el.dataset.countTarget) animateCount(el);
      el.classList.add('is-in');
      // A count element may live inside a reveal wrapper — reveal it too.
      const wrapper = el.parentElement && el.parentElement.classList.contains('js-reveal')
        ? el.parentElement : null;
      if (wrapper) wrapper.classList.add('is-in');
      if (observer) observer.unobserve(el);
    }
  }

  let fallbackTimer = 0;
  function startFallback() {
    if (reduced || fallbackTimer) return;
    fallbackTimer = window.setInterval(() => {
      const pending = document.querySelectorAll('.js-reveal:not(.is-in), b[data-count-target]');
      if (!pending.length) {
        window.clearInterval(fallbackTimer);
        fallbackTimer = 0;
        return;
      }
      pending.forEach(revealIfVisible);
    }, 250);
  }
  cleanups.push(() => { if (fallbackTimer) window.clearInterval(fallbackTimer); });

  function scan(root) {
    if (reduced || !observer) return;
    root.querySelectorAll(REVEAL_SELECTOR).forEach((el) => {
      if (el.dataset.revealReady) return;
      el.dataset.revealReady = '1';
      el.classList.add('js-reveal');
      const parent = el.parentElement;
      if (parent) {
        const siblings = Array.from(parent.children).filter(c => c.dataset.revealReady);
        const index = siblings.indexOf(el);
        if (index > 0) el.style.transitionDelay = `${Math.min(index, 5) * 55}ms`;
      }
      observer.observe(el);
    });

    root.querySelectorAll(COUNT_SELECTOR).forEach((el) => {
      if (el.dataset.countReady) return;
      el.dataset.countReady = '1';
      const original = el.textContent.trim();
      const match = original.match(/^([\d][\d,\.]*)(.*)$/);
      if (!match) return;
      const numeric = match[1].replace(/,/g, '');
      const value = parseFloat(numeric);
      if (!Number.isFinite(value)) return;
      el.dataset.countTarget = String(value);
      el.dataset.countSuffix = match[2];
      el.dataset.countDecimals = String((numeric.split('.')[1] || '').length);
      el.dataset.countComma = match[1].includes(',') ? '1' : '0';
      el.textContent = '0' + match[2];
      observer.observe(el);
    });
  }

  scan(document);
  startFallback();

  // Catalog data is fetched after first paint — watch for newly added nodes.
  if ('MutationObserver' in window) {
    let scheduled = false;
    const mo = new MutationObserver(() => {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => { scheduled = false; scan(document); });
    });
    mo.observe(document.getElementById('root') || document.body, { childList: true, subtree: true });
    cleanups.push(() => mo.disconnect());
  }

  /* ---------------- Scroll-driven details ---------------- */
  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - doc.clientHeight;
      doc.style.setProperty('--scroll-progress', max > 0 ? (doc.scrollTop / max).toFixed(4) : '0');

      const heroImg = document.querySelector('.fr-hero-img');
      if (heroImg && !reduced && doc.scrollTop < 1100) {
        const y = doc.scrollTop * 0.22;
        heroImg.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0) scale(1.06)`;
      }
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();
  cleanups.push(() => {
    window.removeEventListener('scroll', onScroll);
    window.removeEventListener('resize', onScroll);
  });

  /* ---------------- Pointer-follow warmth on hero ---------------- */
  let heroFrame = 0;
  function onPointerMove(event) {
    const hero = event.target.closest ? event.target.closest('.fr-hero') : null;
    if (!hero || reduced) return;
    if (heroFrame) return;
    heroFrame = requestAnimationFrame(() => {
      heroFrame = 0;
      const rect = hero.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      hero.style.setProperty('--mx', `${x.toFixed(1)}%`);
      hero.style.setProperty('--my', `${y.toFixed(1)}%`);
    });
  }
  document.addEventListener('pointermove', onPointerMove, { passive: true });
  cleanups.push(() => document.removeEventListener('pointermove', onPointerMove));

  /* ---------------- Magnetic buttons (fine pointers only) ---------------- */
  const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  let currentButton = null;

  function clearMagnetic() {
    if (currentButton) {
      currentButton.style.transform = '';
      currentButton = null;
    }
  }

  function onButtonMove(event) {
    if (!finePointer || reduced) return;
    const button = event.target.closest ? event.target.closest('.fr-btn') : null;
    if (!button) { clearMagnetic(); return; }
    if (currentButton && currentButton !== button) clearMagnetic();
    currentButton = button;
    const rect = button.getBoundingClientRect();
    const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.07;
    const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.07;
    button.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
  }

  if (finePointer && !reduced) {
    document.addEventListener('pointermove', onButtonMove, { passive: true });
    document.addEventListener('pointerleave', clearMagnetic);
    cleanups.push(() => {
      document.removeEventListener('pointermove', onButtonMove);
      document.removeEventListener('pointerleave', clearMagnetic);
      clearMagnetic();
    });
  }

  return () => cleanups.forEach(fn => fn());
}

/* ---------------- Helpers ---------------- */
function animateCount(el) {
  if (el.dataset.countAnimated) return;
  el.dataset.countAnimated = '1';
  const target = parseFloat(el.dataset.countTarget);
  const suffix = el.dataset.countSuffix || '';
  const decimals = parseInt(el.dataset.countDecimals || '0', 10);
  const useComma = el.dataset.countComma === '1';
  const duration = 1300;
  const start = performance.now();

  const format = (n) => {
    const fixed = n.toFixed(decimals);
    if (!useComma) return fixed;
    const parts = fixed.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  };

  function frame(now) {
    const progress = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    el.textContent = format(target * eased) + suffix;
    if (progress < 1) requestAnimationFrame(frame);
    else el.textContent = format(target) + suffix;
  }
  requestAnimationFrame(frame);
}
