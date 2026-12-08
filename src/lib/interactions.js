/**
 * Site-wide motion layer.
 *
 * Adds progressive enhancement only — if JavaScript is disabled or the user
 * prefers reduced motion, the page remains fully readable and usable.
 *
 * - Scroll reveal with light stagger
 * - Number count-up for the stat bands
 * - Header scroll-progress hairline
 * - Hero parallax + site-wide pointer-follow glow (dark / light pools)
 * - Magnetic buttons on fine-pointer devices
 */

const REVEAL_SELECTOR = [
  '.fr-shead',
  // Product grids deliberately excluded: filtering / paging must show results
  // immediately, not re-run a stagger fade on every click.
  '.fr-ccard', '.fr-tile', '.fr-cert', '.fr-step',
  '.fr-info', '.fr-case', '.fr-chap', '.fr-test', '.fr-terms-item', '.fr-nrow',
  '.fr-bl-card', '.fr-bl-topic', '.fr-ex-card',
  '.fr-about-pic', '.fr-about-txt', '.fr-one-pic', '.fr-one-txt',
  '.fr-photo', '.fr-show-pic', '.fr-press', '.fr-news-l',
  '.fr-loop-row', '.fr-q-in > *', '.fr-stats-in > div', '.fr-cta-in > div',
  '.fr-lead-in', '.fr-coll-meta', '.fr-dt-top > *',
  '.fr-dt-more > *', '.fr-seg > *', '.fr-gallery > *', '.fr-gallery-2 > *',
].join(',');

const COUNT_SELECTOR = '.fr-stats-in b, .fr-q-nums b';

const prefersReduced = () =>
  window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function mountInteractions() {
  const reduced = prefersReduced();
  const finePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;
  const cleanups = [];
  let observer = null;

  // This layer re-mounts on every route change — let the sticky filter bar
  // re-centre its active chip once the new category has rendered.
  document.querySelectorAll('.fr-pd-sub').forEach((bar) => { delete bar.dataset.pillCentered; });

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

  // On narrow screens the sub-category rail scrolls horizontally; keep the
  // selected chip in view so users never lose their place after a switch.
  function centerActivePill() {
    const bar = document.querySelector('.fr-pd-sub');
    if (!bar || bar.dataset.pillCentered) return;
    const active = bar.querySelector('a.on');
    if (!active) return;
    bar.dataset.pillCentered = '1';
    if (bar.scrollWidth <= bar.clientWidth + 4) return;
    bar.scrollLeft = Math.max(0, active.offsetLeft - (bar.clientWidth - active.offsetWidth) / 2);
  }

  function scan(root) {
    centerActivePill();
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

      // Reflect the pinned state of the sticky sub-category bar, so it only
      // gains its stronger backdrop / shadow while floating over products.
      const stickyBars = document.querySelectorAll('.fr-pd-sub');
      if (stickyBars.length) {
        const headerH = parseFloat(getComputedStyle(doc).getPropertyValue('--header-h')) || 72;
        stickyBars.forEach((bar) => {
          const top = bar.getBoundingClientRect().top;
          // Pinned means exactly aligned to the header. Once released at the
          // end of its container it scrolls away (top < headerH), so drop the
          // floating treatment instead of leaving a stale class behind.
          bar.classList.toggle('is-stuck', Math.abs(top - headerH) <= 3);
        });
      }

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

  /* ---------------- Site-wide pointer-follow glow ----------------
     One shared coordinate drives two fixed light pools. `dark` reproduces
     the original homepage champagne highlight on dark sections; `light`
     switches to a warm amber / bronze alpha pool, because a blend-mode glow
     is virtually invisible on ivory. Both sit in the root stacking context,
     hence they live directly under <body>.
     Touch devices and reduced-motion users get neither layer nor listener. */
  const glowEnabled = !reduced && finePointer && typeof document.elementsFromPoint === 'function';

  // Reduced-motion or touch sessions must not keep a stale, frozen pool alive.
  if (!glowEnabled) {
    document.querySelectorAll('.fr-glow-dark, .fr-glow-light').forEach((el) => el.remove());
    delete document.documentElement.dataset.glowOn;
    delete document.documentElement.dataset.glowTone;
  }

  if (glowEnabled) {
    const root = document.documentElement;
    let dark = document.querySelector('.fr-glow-dark');
    let light = document.querySelector('.fr-glow-light');
    // Reuse the layers across route changes — the motion layer re-mounts on
    // every navigation, but the glow should never blink out mid-session.
    if (!dark || !light) {
      dark = document.createElement('div');
      dark.className = 'fr-glow-dark';
      dark.setAttribute('aria-hidden', 'true');
      light = document.createElement('div');
      light.className = 'fr-glow-light';
      light.setAttribute('aria-hidden', 'true');
      document.body.appendChild(dark);
      document.body.appendChild(light);
    }

    const DARK_ZONES = [
      '.fr-hero', '.fr-phero.has-img', '.fr-q', '.fr-press',
      '.fr-cta-in', '.fr-footer', '.fr-xcat',
    ].join(',');
    // Fixed chrome sits above the glow layer; skip it when sampling the tone
    // so a transparent header does not misread the hero underneath as light.
    const SKIP_ZONES = '.fr-header, .fr-drawer, .fr-drawer-scrim, .fr-glow-dark, .fr-glow-light';

    let targetX = 0, targetY = 0, currentX = 0, currentY = 0;
    let glowFrame = 0, placed = false;

    function stepGlow() {
      glowFrame = 0;
      // A short ease gives the pool a "following" feel instead of snapping.
      currentX += (targetX - currentX) * 0.22;
      currentY += (targetY - currentY) * 0.22;
      root.style.setProperty('--gx', `${currentX.toFixed(1)}px`);
      root.style.setProperty('--gy', `${currentY.toFixed(1)}px`);
      if (Math.abs(targetX - currentX) > 0.4 || Math.abs(targetY - currentY) > 0.4) {
        glowFrame = requestAnimationFrame(stepGlow);
      }
    }

    function toneAt(x, y) {
      const stack = document.elementsFromPoint(x, y) || [];
      for (let i = 0; i < stack.length; i += 1) {
        const el = stack[i];
        if (!el || !el.closest) continue;
        if (el.closest(SKIP_ZONES)) continue;
        return el.closest(DARK_ZONES) ? 'dark' : 'light';
      }
      return 'light';
    }

    function onGlowMove(event) {
      if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      targetX = event.clientX;
      targetY = event.clientY;
      if (!placed) { currentX = targetX; currentY = targetY; placed = true; }
      root.dataset.glowOn = '1';
      const tone = toneAt(targetX, targetY);
      if (root.dataset.glowTone !== tone) root.dataset.glowTone = tone;
      if (!glowFrame) glowFrame = requestAnimationFrame(stepGlow);
    }

    function hideGlow() { delete root.dataset.glowOn; }
    function onPointerOut(event) { if (!event.relatedTarget) hideGlow(); }
    function onVisibility() { if (document.hidden) hideGlow(); }

    document.addEventListener('pointermove', onGlowMove, { passive: true });
    document.addEventListener('mouseout', onPointerOut, { passive: true });
    window.addEventListener('blur', hideGlow);
    document.addEventListener('visibilitychange', onVisibility);
    cleanups.push(() => {
      document.removeEventListener('pointermove', onGlowMove);
      document.removeEventListener('mouseout', onPointerOut);
      window.removeEventListener('blur', hideGlow);
      document.removeEventListener('visibilitychange', onVisibility);
      if (glowFrame) cancelAnimationFrame(glowFrame);
      hideGlow();
    });
  }

  /* ---------------- Magnetic buttons (fine pointers only) ---------------- */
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
