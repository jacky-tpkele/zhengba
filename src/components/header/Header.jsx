import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, X, ArrowRight, Droplets, ShowerHead, LayoutGrid } from 'lucide-react';
import { NAV, TOPS } from '../../data/site';
import { useCatalog } from '../../lib/catalog';

const SOLID_PREFIXES = ['/about', '/quality', '/showroom', '/cases', '/news', '/contact'];

function isPlainPath(pathname) {
  if (/^\/products\/[^/]+$/.test(pathname)) return true; // product detail: light page top, solid header
  return SOLID_PREFIXES.some(p => pathname === p || pathname.startsWith(p + '/'));
}

const TOPICONS = { faucets: Droplets, showers: ShowerHead, accessories: LayoutGrid };

export default function Header() {
  const location = useLocation();
  const { catalog } = useCatalog();
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [active, setActive] = useState('cat:' + TOPS[0].slug);
  const plain = isPlainPath(location.pathname);

  const railItems = useMemo(() => {
    if (!catalog) return null;
    const m = new Map();
    for (const t of TOPS) {
      const items = catalog.inCat(t.slug);
      const hero = items.find(p => p.img && p.img[0] !== '/assets/images/placeholder.svg') || items[0] || null;
      const cat = catalog.byCatSlug(t.slug);
      m.set('cat:' + t.slug, { kind: 'cat', label: t.label, count: cat ? cat.count : 0, hero, to: '/products/category/' + t.slug, cta: 'view category' });
    }
    for (const s of (catalog.seriesList || [])) {
      const items = catalog.inSeries(s.slug);
      const hero = items.find(p => p.img && p.img[0] !== '/assets/images/placeholder.svg') || items[0] || null;
      m.set('ser:' + s.slug, { kind: 'ser', label: s.name, count: items.length, hero, to: '/collections/' + s.slug, cta: 'view collection' });
    }
    return m;
  }, [catalog]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setDrawer(false); setCatalogOpen(false); }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [drawer]);

  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') { setCatalogOpen(false); setDrawer(false); } };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const solid = plain || scrolled || catalogOpen;
  const cls = 'fr-header' + (solid ? ' is-scrolled' : ' is-over');
  const total = catalog ? catalog.products.length : 0;
  const act = railItems ? railItems.get(active) : null;

  return (
    <header className={cls} data-component="site-header" onMouseLeave={() => setCatalogOpen(false)}>
      <div className="fr-w fr-hbar">
        <Link className="fr-logo" to="/" aria-label="ZHENGBA home">
          <span className="fr-logo-mark">ZB</span>
          <span className="fr-logo-wrap"><span>ZHENGBA</span><small className="fr-logo-sub">Sanitary Ware</small></span>
        </Link>
        <nav className="fr-nav" aria-label="Main">
          <ul>
            {NAV.map(item => {
              const on = location.pathname === item.to || (item.to !== '/' && location.pathname.startsWith(item.to));
              return (
                <li key={item.to} className={on ? 'on' : ''}
                    onMouseEnter={() => { if (!item.mega) setCatalogOpen(false); }}>
                  <Link to={item.to} onMouseEnter={item.mega ? () => setCatalogOpen(true) : undefined}
                        onFocus={item.mega ? () => setCatalogOpen(true) : undefined}>
                    {item.label}{item.drop || item.mega ? <ChevronDown className="fr-caret" aria-hidden="true" /> : null}
                  </Link>
                  {item.drop ? (
                    <div className="fr-drop">
                      <div>
                        {item.drop.map(d => <Link key={d.to} to={d.to}>{d.label}</Link>)}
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
            <button type="button" className="on" aria-current="true">EN</button>
          </div>
          <Link className="fr-btn fr-btn-p fr-hcta" to="/contact">Request a Quote</Link>
          <button type="button" className="fr-burger" aria-label="Open menu" aria-expanded={drawer ? 'true' : 'false'} onClick={() => setDrawer(true)}>
            <span /><span /><span />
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
              <span className="fr-xcat-hint">Select a category →</span>
            </div>

            <div className="fr-xcat-body fr-xcat-body-slim">
              <nav className="fr-xcat-list" aria-label="Product categories">
                {TOPS.map(t => {
                  const Icon = TOPICONS[t.slug] || Droplets;
                  const h = railItems ? railItems.get('cat:' + t.slug) : null;
                  return (
                    <button key={t.slug} type="button"
                            className={'fr-xcat-item fr-xcat-item-top' + (active === 'cat:' + t.slug ? ' on' : '')}
                            onMouseEnter={() => setActive('cat:' + t.slug)}
                            onFocus={() => setActive('cat:' + t.slug)}
                            onClick={() => { window.location.href = '/products/category/' + t.slug; }}>
                      <span className="fr-xcat-ico"><Icon size={22} aria-hidden="true" /></span>
                      <span className="fr-xcat-name">
                        <b>{t.label}</b>
                        <small>{h ? h.count : 0} models</small>
                      </span>
                      <ArrowRight className="fr-xcat-go" size={16} aria-hidden="true" />
                    </button>
                  );
                })}
                {(catalog && catalog.seriesList && catalog.seriesList.length) ? (
                  <div className="fr-xcat-coll">
                    <span className="fr-xcat-collhead">Shop by Collection</span>
                    <div className="fr-xcat-chips">
                      {catalog.seriesList.map(s => {
                        const key = 'ser:' + s.slug;
                        const it = railItems ? railItems.get(key) : null;
                        return (
                          <button key={s.slug} type="button"
                                  className={'fr-xcat-chip' + (active === key ? ' on' : '')}
                                  onMouseEnter={() => setActive(key)}
                                  onFocus={() => setActive(key)}
                                  onClick={() => { window.location.href = '/collections/' + s.slug; }}>
                            <b>{s.name}</b>
                            <small>{it ? it.count : s.count}</small>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}
                <p className="fr-xcat-note">Can't find what you need? We build to specification.</p>
              </nav>

              <div className="fr-xcat-single">
                {act ? (
                  <div className="fr-xcat-stack">
                    <Link className="fr-xcat-fig" to={act.to}>
                      <span className="fr-xcat-heropic">
                        <img src={(act.hero && act.hero.img && act.hero.img[0]) || '/assets/images/placeholder.svg'} alt={(act.hero ? act.hero.n + ' ' + act.hero.m : act.label)} />
                      </span>
                    </Link>
                    <div className="fr-xcat-caprow">
                      <Link className="fr-xcat-figcap" to={act.to}>
                        <b>{act.label}</b>
                        <span className="fr-xcat-figmeta">{act.count} models — {act.cta} <ArrowRight size={14} aria-hidden="true" /></span>
                      </Link>
                      <Link className="fr-btn fr-btn-p fr-xcat-cta" to="/contact">Request a Custom Solution <ArrowRight size={16} aria-hidden="true" /></Link>
                    </div>
                  </div>
                ) : <div className="fr-xcat-fig" />}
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
              <span className="fr-logo"><span className="fr-logo-mark">ZB</span><span className="fr-logo-wrap"><span>ZHENGBA</span><small className="fr-logo-sub">Sanitary Ware</small></span></span>
              <button type="button" className="fr-drawer-close" aria-label="Close menu" onClick={() => setDrawer(false)}><X /></button>
            </div>
            {NAV.map(item => (
              <div key={item.to}>
                <Link className="fr-dl" to={item.to}>{item.label}</Link>
                {item.mega ? (
                  <div className="fr-dm-group">
                    {TOPS.map(t => (
                      <div key={t.slug}>
                        <Link className="fr-dm-top" to={'/products/category/' + t.slug}>{t.label}</Link>
                        {(catalog ? catalog.subsOf(t.slug) : []).map(s => (
                          <Link className="fr-dm-sub" key={s.slug} to={'/products/category/' + s.slug}>{s.label}</Link>
                        ))}
                      </div>
                    ))}
                    {(catalog && catalog.seriesList || []).map(s => (
                      <Link className="fr-dm-coll" key={s.slug} to={'/collections/' + s.slug}>{s.name} collection →</Link>
                    ))}
                  </div>
                ) : null}
                {item.drop ? (
                  <div className="fr-dm-group">
                    {item.drop.map(d => <Link className="fr-dm-sub" key={d.to} to={d.to}>{d.label}</Link>)}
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
