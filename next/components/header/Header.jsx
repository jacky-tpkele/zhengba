'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, X, ArrowRight, Droplets, ShowerHead, LayoutGrid, Check } from 'lucide-react';
import { NAV, TOPS } from '../../data/site';
import { InquiryLink } from '../common/Inquiry';

const SOLID_PREFIXES = ['/about', '/quality', '/showroom', '/cases', '/blog', '/news', '/contact', '/products', '/collections'];

function isPlainPath(pathname) {
  if (/^\/products\/[^/]+$/.test(pathname)) return true; // product detail: light page top, solid header
  return SOLID_PREFIXES.some((p) => pathname === p || pathname.startsWith(p + '/'));
}

const TOPICONS = { faucets: Droplets, showers: ShowerHead, accessories: LayoutGrid };

const MEGA = {
  faucets: {
    img: '/assets/images/site/mega-faucets.webp',
    eyebrow: 'DESIGNED FOR EVERYDAY LIVING',
    headline: 'Precision in Every Detail.',
    description:
      'Versatile faucet collections combining refined design, reliable functionality and flexible customization for modern living spaces.',
    benefits: [
      'Contemporary & Timeless Designs',
      'Multiple Finishes & Styles',
      'Flexible Product Customization',
      'OEM & ODM Solutions',
    ],
  },
  showers: {
    img: '/assets/images/site/mega-showers.webp',
    eyebrow: 'REIMAGINE YOUR SHOWER EXPERIENCE',
    headline: 'Elevate Every Shower.',
    description:
      'Complete shower solutions that bring together modern aesthetics, intuitive functionality and everyday comfort.',
    benefits: [
      'Complete Shower Systems',
      'Multiple Spray Functions',
      'Diverse Design & Finish Options',
      'Residential & Hospitality Solutions',
    ],
  },
  accessories: {
    img: '/assets/images/site/mega-accessories.webp',
    eyebrow: 'COMPLETE THE BATHROOM SPACE',
    headline: 'The Finishing Touch.',
    description:
      'Thoughtfully designed bathroom accessories that bring organization, functionality and a cohesive aesthetic to every space.',
    benefits: [
      'Coordinated Accessory Collections',
      'Practical & Space-Saving Designs',
      'Multiple Materials & Finishes',
      'Flexible Project Matching',
    ],
  },
};

const MEGA_SERIES = {
  'simple-shower-set': {
    img: '/assets/images/site/mega-series-simple.webp',
    eyebrow: 'THE ESSENTIALS, DONE RIGHT',
    headline: 'Simple. Solid. Ready to Sell.',
    description:
      'Clean lines and dependable construction — the entry-level shower set that earns shelf space in value-driven markets.',
    benefits: [
      'Streamlined, Timeless Silhouette',
      'Reliable Cartridges & Solid Build',
      'Competitive Volume Pricing',
      'Easy to Stock, Easy to Install',
    ],
  },
  'basic-no-led': {
    img: '/assets/images/site/mega-series-basic.webp',
    eyebrow: 'EVERYDAY COMFORT, NO COMPROMISE',
    headline: 'All Function. No Electronics.',
    description:
      'Full-function thermostatic shower systems without digital components — a dependable volume line for projects and retail programmes.',
    benefits: [
      'Thermostatic Temperature Control',
      'Multiple Rain & Spray Functions',
      'No Electronics, Fewer Failures',
      'Built for Project Volumes',
    ],
  },
  'premium-oem-no-led': {
    img: '/assets/images/site/mega-series-oem.webp',
    eyebrow: 'BUILT TO CARRY YOUR BRAND',
    headline: 'Your Label, Our Craft.',
    description:
      'Brand-grade finishes, coordinated packaging and consistent batch quality for distributors selling under their own label.',
    benefits: [
      'Private-Label & OEM Programme',
      'Premium Finishes & Packaging',
      'Consistent Batch-to-Batch Quality',
      'Tailored Specs & Configuration',
    ],
  },
  'smart-led': {
    img: '/assets/images/site/mega-series-smart.webp',
    eyebrow: 'THE FLAGSHIP EXPERIENCE',
    headline: 'Shower, Reimagined.',
    description:
      'Digital display, LED atmosphere and music shower systems — the showcase range that stops customers at the shelf.',
    benefits: [
      'Digital Temperature Display',
      'LED Ambient Lighting',
      'Music & Multi-Function Systems',
      'Showroom-Ready Flagship Design',
    ],
  },
};

/** Defensive fallback so a newly added series never renders a blank stage. */
function seriesStory(act, nav) {
  const raw = (nav.series || []).find((s) => s.slug === act.slug) || null;
  return {
    img: '/assets/images/site/mega-showers.webp',
    eyebrow: 'SHOWER COLLECTION',
    headline: act.label + '.',
    description:
      (raw && raw.desc) || 'A coordinated shower collection engineered for dependable everyday performance.',
    benefits: [
      'Coordinated Shower Systems',
      'Multiple Functions & Finishes',
      'Project & Retail Ready',
      'OEM & ODM Support',
    ],
  };
}

export default function Header({ nav }) {
  const pathname = usePathname() || '/';
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [active, setActive] = useState('cat:' + TOPS[0].slug);
  const plain = isPlainPath(pathname);

  /* Counts, labels and routes stay data-driven — nothing here is hard-coded. */
  const railItems = useMemo(() => {
    const m = new Map();
    for (const t of TOPS) {
      const cat = (nav.tops || []).find((c) => c.slug === t.slug);
      m.set('cat:' + t.slug, {
        kind: 'cat',
        slug: t.slug,
        label: t.label,
        count: cat ? cat.count : 0,
        to: '/products/category/' + t.slug,
      });
    }
    for (const s of nav.series || []) {
      m.set('ser:' + s.slug, {
        kind: 'ser',
        slug: s.slug,
        label: s.name,
        count: s.count,
        to: '/collections/' + s.slug,
      });
    }
    return m;
  }, [nav]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setDrawer(false);
    setCatalogOpen(false);
  }, [pathname]);

  useEffect(() => {
    const narrow = window.matchMedia('(max-width: 900px)').matches;
    document.body.style.overflow = drawer || (narrow && catalogOpen) ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [drawer, catalogOpen]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setCatalogOpen(false);
        setDrawer(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const solid = plain || scrolled || catalogOpen;
  const cls = 'fr-header' + (solid ? ' is-scrolled' : ' is-over');
  const total = nav.total || 0;
  const act = railItems.get(active) || null;
  const story = act
    ? act.kind === 'cat'
      ? MEGA[act.slug] || null
      : MEGA_SERIES[act.slug] || seriesStory(act, nav)
    : null;
  const isSeries = !!act && act.kind === 'ser';

  return (
    <header
      className={cls}
      data-component="site-header"
      onMouseLeave={() => {
        if (window.matchMedia('(hover: hover)').matches) setCatalogOpen(false);
      }}
    >
      <div className="fr-w fr-hbar">
        <Link className="fr-logo" href="/" aria-label="ZHENGBA home">
          <span className="fr-logo-img" role="img" aria-label="ZHENGBA" />
        </Link>
        <nav className="fr-nav" aria-label="Main">
          <ul>
            {NAV.map((item) => {
              const on = pathname === item.to || (item.to !== '/' && pathname.startsWith(item.to));
              return (
                <li
                  key={item.to}
                  className={on ? 'on' : ''}
                  onMouseEnter={() => {
                    if (!item.mega) setCatalogOpen(false);
                  }}
                >
                  <Link
                    href={item.to}
                    onMouseEnter={item.mega ? () => setCatalogOpen(true) : undefined}
                    onFocus={item.mega ? () => setCatalogOpen(true) : undefined}
                    onClick={
                      item.mega
                        ? (e) => {
                            // Narrow screens have no hover: first tap opens the catalogue.
                            if (window.matchMedia('(max-width: 900px)').matches && !catalogOpen) {
                              e.preventDefault();
                              setCatalogOpen(true);
                            }
                          }
                        : undefined
                    }
                  >
                    {item.label}
                    {item.drop || item.mega ? <ChevronDown className="fr-caret" aria-hidden="true" /> : null}
                  </Link>
                  {item.drop ? (
                    <div className="fr-drop">
                      <div>
                        {item.drop.map((d) => (
                          <Link key={d.to} href={d.to}>
                            {d.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="fr-hact">
          <div className="fr-lang" role="group" aria-label="Language">
            <button type="button" className="on" aria-current="true">
              EN
            </button>
          </div>
          <InquiryLink className="fr-btn fr-btn-p fr-hcta" href="/contact">
            Request a Quote
          </InquiryLink>
          <button
            type="button"
            className="fr-burger"
            aria-label="Open menu"
            aria-expanded={drawer ? 'true' : 'false'}
            onClick={() => setDrawer(true)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {catalogOpen ? (
        <div className="fr-xcat" data-component="product-catalog" onMouseEnter={() => setCatalogOpen(true)}>
          <div className="fr-w fr-xcat-in">
            <div className="fr-xcat-top">
              <div>
                <span className="fr-xcat-kick">Product Catalogue / {total} Models</span>
                <h2>Everything for the water space.</h2>
              </div>
              <span className="fr-xcat-hint">Hover to explore →</span>
              <button type="button" className="fr-xcat-close" aria-label="Close catalogue" onClick={() => setCatalogOpen(false)}>
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="fr-xcat-body">
              <nav className="fr-xcat-list" aria-label="Product categories">
                <span className="fr-xcat-colhead">Categories</span>
                {TOPS.map((t) => {
                  const Icon = TOPICONS[t.slug] || Droplets;
                  const h = railItems.get('cat:' + t.slug) || null;
                  const key = 'cat:' + t.slug;
                  const on = active === key;
                  return (
                    <div
                      key={t.slug}
                      className={'fr-xcat-item fr-xcat-item-top' + (on ? ' on' : '')}
                      role="button"
                      tabIndex={0}
                      aria-pressed={on}
                      onMouseEnter={() => setActive(key)}
                      onFocus={() => setActive(key)}
                      onClick={() => setActive(key)}
                      onKeyDown={(e) => {
                        if (e.target !== e.currentTarget) return;
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setActive(key);
                        }
                      }}
                    >
                      <span className="fr-xcat-ico">
                        <Icon size={20} aria-hidden="true" />
                      </span>
                      <span className="fr-xcat-name">
                        <b>{t.label}</b>
                        <small>{h ? h.count : 0} models</small>
                      </span>
                      <Link
                        className="fr-xcat-go"
                        href={'/products/category/' + t.slug}
                        aria-label={'Open ' + t.label}
                        onClick={(e) => e.stopPropagation()}
                      >
                        <ArrowRight size={16} aria-hidden="true" />
                      </Link>
                    </div>
                  );
                })}
                {nav.series && nav.series.length ? (
                  <div className="fr-xcat-coll">
                    <span className="fr-xcat-collhead">Shop by Collection</span>
                    <div className="fr-xcat-chips">
                      {nav.series.map((s) => {
                        const key = 'ser:' + s.slug;
                        const it = railItems.get(key) || null;
                        const on = active === key;
                        return (
                          <Link
                            key={s.slug}
                            className={'fr-xcat-chip' + (on ? ' on' : '')}
                            href={'/collections/' + s.slug}
                            aria-current={on ? 'true' : undefined}
                            onMouseEnter={() => setActive(key)}
                            onFocus={() => setActive(key)}
                          >
                            <b>{s.name}</b>
                            <small>{it ? it.count : s.count}</small>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
                <p className="fr-xcat-note">Can&apos;t find what you need? We build to specification.</p>
              </nav>

              <div className="fr-xcat-stage">
                {act && story ? (
                  <div className="fr-xcat-reveal" key={active}>
                    <Link
                      className="fr-xcat-fig"
                      href={act.to}
                      aria-label={(isSeries ? 'View collection ' : 'View category ') + act.label}
                    >
                      <span className="fr-xcat-heropic">
                        <img src={story.img} alt={act.label + (isSeries ? ' shower collection' : ' products')} />
                      </span>
                    </Link>
                    <div className="fr-xcat-stage-cap">
                      <b className="fr-xcat-stage-name">{act.label}</b>
                      <span className="fr-xcat-stage-count">{act.count} Models</span>
                      <Link className="fr-xcat-view" href={act.to}>
                        {isSeries ? 'View Collection' : 'View Category'} <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                ) : (
                  <div className="fr-xcat-fig" />
                )}
              </div>

              <div className="fr-xcat-promo">
                {act && story ? (
                  <div className="fr-xcat-reveal" key={active}>
                    <span className="fr-xcat-eyebrow">{story.eyebrow}</span>
                    <h3 className="fr-xcat-headline">{story.headline}</h3>
                    <p className="fr-xcat-desc">{story.description}</p>
                    <ul className="fr-xcat-benefits">
                      {story.benefits.map((b) => (
                        <li key={b}>
                          <Check className="fr-xcat-check" size={16} strokeWidth={1.8} aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <InquiryLink
                      className="fr-btn fr-btn-p fr-xcat-cta"
                      onClick={() => setCatalogOpen(false)}
                      href={
                        isSeries
                          ? '/contact?ref=' + encodeURIComponent(act.label + ' Collection') + '&purpose=Quotation'
                          : '/contact'
                      }
                    >
                      {isSeries ? 'Discuss This Collection' : 'Request a Custom Solution'}{' '}
                      <ArrowRight size={16} aria-hidden="true" />
                    </InquiryLink>
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {drawer ? (
        <>
          <div className="fr-drawer-scrim" onClick={() => setDrawer(false)} aria-hidden="true" />
          <div className="fr-drawer" role="dialog" aria-label="Site menu">
            <div className="fr-drawer-head">
              <span className="fr-logo">
                <span className="fr-logo-img" role="img" aria-label="ZHENGBA" />
              </span>
              <button type="button" className="fr-drawer-close" aria-label="Close menu" onClick={() => setDrawer(false)}>
                <X />
              </button>
            </div>
            {NAV.map((item) => (
              <div key={item.to}>
                <Link className="fr-dl" href={item.to}>
                  {item.label}
                </Link>
                {item.mega ? (
                  <div className="fr-dm-group">
                    <button
                      type="button"
                      className="fr-dm-catalog"
                      onClick={() => {
                        setDrawer(false);
                        setCatalogOpen(true);
                      }}
                    >
                      Browse Product Catalogue <ArrowRight size={15} aria-hidden="true" />
                    </button>
                    {TOPS.map((t) => (
                      <div key={t.slug}>
                        <Link className="fr-dm-top" href={'/products/category/' + t.slug}>
                          {t.label}
                        </Link>
                        {(nav.subs && nav.subs[t.slug] ? nav.subs[t.slug] : []).map((s) => (
                          <Link className="fr-dm-sub" key={s.slug} href={'/products/category/' + s.slug}>
                            {s.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                    {(nav.series || []).map((s) => (
                      <Link className="fr-dm-coll" key={s.slug} href={'/collections/' + s.slug}>
                        {s.name} collection →
                      </Link>
                    ))}
                  </div>
                ) : null}
                {item.drop ? (
                  <div className="fr-dm-group">
                    {item.drop.map((d) => (
                      <Link className="fr-dm-sub" key={d.to} href={d.to}>
                        {d.label}
                      </Link>
                    ))}
                  </div>
                ) : null}
              </div>
            ))}
          </div>
        </>
      ) : null}
    </header>
  );
}
