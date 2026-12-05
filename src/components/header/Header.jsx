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
  const [active, setActive] = useState(TOPS[0].slug);
  const plain = isPlainPath(location.pathname);

  const heroes = useMemo(() => {
    if (!catalog) return null;
    const m = new Map();
    for (const t of TOPS) {
      const items = catalog.inCat(t.slug);
      const hero = items.find(p => p.img && p.img[0] !== '/assets/images/placeholder.svg') || items[0] || null;
      const cat = catalog.byCatSlug(t.slug);
      m.set(t.slug, { hero, count: cat ? cat.count : 0 });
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
  const act = heroes ? heroes.get(active) : null;
  const actTop = TOPS.find(t => t.slug === active);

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
                  const h = heroes ? heroes.get(t.slug) : null;
                  return (
                    <button key={t.slug} type="button"
                            className={'fr-xcat-item fr-xcat-item-top' + (active === t.slug ? ' on' : '')}
                            onMouseEnter={() => setActive(t.slug)}
                            onFocus={() => setActive(t.slug)}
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
                <p className="fr-xcat-note">Can't find what you need? We build to specification.</p>
              </nav>

              <div className="fr-xcat-single">
                {act && actTop ? (
                  <Link className="fr-xcat-fig" to={'/products/category/' + actTop.slug}>
                    <span className="fr-xcat-heropic">
                      <img src={(act.hero && act.hero.img && act.hero.img[0]) || '/assets/images/placeholder.svg'} alt={(act.hero ? act.hero.n + ' ' + act.hero.m : actTop.label)} />
                    </span>
                    <span className="fr-xcat-figcap">
                      <b>{actTop.label}</b>
                      <span className="fr-xcat-figmeta">{act.count} models — view category <ArrowRight size={14} aria-hidden="true" /></span>
                    </span>
                  </Link>
                ) : <div className="fr-xcat-fig" />}
              </div>
            </div>

            <div className="fr-xcat-foot">
              <Link className="fr-btn fr-btn-p" to="/contact">Request a Custom Solution <ArrowRight size={18} aria-hidden="true" /></Link>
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
