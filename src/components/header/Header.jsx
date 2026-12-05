import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, X, ArrowRight, Droplets, Wrench, CircleDot, Waves, Link2, SprayCan, ShowerHead, Bath, LayoutGrid, Box, Zap, ShieldCheck, Gauge } from 'lucide-react';
import { NAV, TOPS } from '../../data/site';
import { useCatalog } from '../../lib/catalog';

const SOLID_PREFIXES = ['/about', '/quality', '/showroom', '/cases', '/news', '/contact'];

function isPlainPath(pathname) {
  return SOLID_PREFIXES.some(p => pathname === p || pathname.startsWith(p + '/'));
}

const ICONS = {
  'single-handle-faucets': Droplets, 'dual-handle-faucets': Droplets, 'sensor-faucets': Zap, 'water-taps': Droplets,
  'angle-valves': Wrench, 'ball-valves': CircleDot, 'check-gate-valves': ShieldCheck, 'floor-drains': Waves,
  'basin-drains': Waves, 'hoses': Link2, 'shattafs': SprayCan, 'lift-shower-sets': ShowerHead,
  'shower-heads': ShowerHead, 'concealed-showers': Bath, 'bathroom-accessories': LayoutGrid, 'bathroom-cabinets': Box,
};

function useProfiles(catalog) {
  return useMemo(() => {
    if (!catalog) return null;
    const map = new Map();
    for (const cat of catalog.cats) {
      const items = catalog.inCat(cat.slug);
      const withImg = items.find(p => p.img && p.img[0] !== '/assets/images/placeholder.svg');
      const agg = new Map();
      for (const p of items) {
        for (const [k, v] of (p.pts || [])) {
          if (!agg.has(k)) agg.set(k, new Map());
          const byVal = agg.get(k);
          byVal.set(v, (byVal.get(v) || 0) + 1);
        }
      }
      const bonus = k => {
        const s = k.toLowerCase();
        if (/material|body|cartridge|ceramic|brass|finish|surface|valve|element|core|type/.test(s)) return 2;
        if (/size|inlet|connection|thread|pressure|flow|angle|length|mount|hole|spec/.test(s)) return 1.5;
        if (/delivery|sample|packing|moq|warranty|lead/.test(s)) return 0.2;
        return 1;
      };
      const keys = [...agg.entries()].map(([k, byVal]) => {
        const [topVal, n] = [...byVal.entries()].sort((a, b) => b[1] - a[1])[0];
        const has = items.filter(p => (p.pts || []).some(([kk]) => kk === k)).length;
        return { k, topVal, cover: items.length ? has / items.length : 0 };
      }).filter(x => x.cover >= 0.3).sort((a, b) => (b.cover * bonus(b.k)) - (a.cover * bonus(a.k)));
      const chips = [];
      for (const row of keys.slice(0, 3)) {
        for (const part of row.topVal.split(',')) {
          const t = part.trim();
          if (t && t.length <= 16 && !chips.includes(t)) chips.push(t);
          if (chips.length >= 4) break;
        }
        if (chips.length >= 4) break;
      }
      map.set(cat.slug, { hero: withImg || items[0] || null, models: items.slice(0, 5), whys: keys.slice(0, 4), chips });
    }
    return map;
  }, [catalog]);
}

export default function Header() {
  const location = useLocation();
  const { catalog } = useCatalog();
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [active, setActive] = useState(null);
  const profiles = useProfiles(catalog);
  const plain = isPlainPath(location.pathname);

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

  useEffect(() => {
    if (catalogOpen && !active && catalog) {
      const first = catalog.cats.find(c => !c.top && c.count > 0);
      if (first) setActive(first.slug);
    }
  }, [catalogOpen, catalog, active]);

  const solid = plain || scrolled || catalogOpen;
  const cls = 'fr-header' + (solid ? ' is-scrolled' : ' is-over');
  const total = catalog ? catalog.products.length : 0;
  const act = active && profiles ? profiles.get(active) : null;
  const actCat = catalog && active ? catalog.byCatSlug(active) : null;

  return (
    <header className={cls} data-component="site-header" onMouseLeave={() => setCatalogOpen(false)}>
      <div className="fr-w fr-hbar">
        <Link className="fr-logo" to="/" aria-label="ZHENGBA home">
          <span className="fr-logo-mark">ZB</span>
          <span>ZHEN<b>GBA</b></span>
        </Link>
        <nav className="fr-nav" aria-label="Main">
          <ul>
            {NAV.map(item => {
              const on = location.pathname === item.to || (item.to !== '/' && location.pathname.startsWith(item.to));
              return (
                <li key={item.to} className={on ? 'on' : ''}
                    onMouseEnter={() => { if (!item.mega) setCatalogOpen(false); }}>
                  <Link to={item.to}
                        onMouseEnter={item.mega ? () => setCatalogOpen(true) : undefined}>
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

            <div className="fr-xcat-body">
              <nav className="fr-xcat-list" aria-label="Product categories">
                {TOPS.map(top => (
                  <div className="fr-xcat-group" key={top.slug}>
                    <span className="fr-xcat-gtop">{top.label}</span>
                    {catalog ? catalog.subsOf(top.slug).map(s => {
                      const Icon = ICONS[s.slug] || CircleDot;
                      return (
                        <button key={s.slug} type="button"
                                className={'fr-xcat-item' + (active === s.slug ? ' on' : '')}
                                onMouseEnter={() => setActive(s.slug)}
                                onFocus={() => setActive(s.slug)}
                                onClick={() => { window.location.href = '/products/category/' + s.slug; }}>
                          <span className="fr-xcat-ico"><Icon size={20} aria-hidden="true" /></span>
                          <span className="fr-xcat-name">
                            <b>{s.label}</b>
                            <small>{s.count} models</small>
                          </span>
                          <ArrowRight className="fr-xcat-go" size={16} aria-hidden="true" />
                        </button>
                      );
                    }) : null}
                  </div>
                ))}
                <p className="fr-xcat-note">Can't find what you need? We build to specification.</p>
              </nav>

              <div className="fr-xcat-detail">
                {act && actCat ? (
                  <>
                    <Link className="fr-xcat-hero" to={'/products/' + (act.hero ? act.hero.s : actCat.slug)}>
                      <span className="fr-xcat-heropic">
                        <img src={(act.hero && act.hero.img && act.hero.img[0]) || '/assets/images/placeholder.svg'} alt={(act.hero ? act.hero.n + ' ' + act.hero.m : actCat.label)} />
                      </span>
                      <span className="fr-xcat-herobar">
                        <b>{act.hero ? act.hero.n : actCat.label}</b>
                        <small>{act.hero ? act.hero.m : ''} / {actCat.label}</small>
                      </span>
                    </Link>

                    <div className="fr-xcat-col">
                      <h4>Models in {actCat.label}</h4>
                      {act.models.map(p => (
                        <Link className="fr-xcat-mrow" key={p.s} to={'/products/' + p.s}>
                          <span><b>{p.m}</b><small>{p.n}</small></span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </Link>
                      ))}
                      <Link className="fr-xcat-viewall" to={'/products/category/' + actCat.slug}>View all {actCat.count} models →</Link>
                    </div>

                    <div className="fr-xcat-col">
                      <h4>Why {actCat.label}</h4>
                      {act.whys.length ? act.whys.map((w, i) => (
                        <div className="fr-xcat-why" key={w.k}>
                          <b>0{i + 1}</b>
                          <span><strong>{w.k}</strong><small>{w.topVal.length > 52 ? w.topVal.slice(0, 52) + '…' : w.topVal}</small></span>
                        </div>
                      )) : (
                        <div className="fr-xcat-why"><b>01</b><span><strong>{actCat.count} models online</strong><small>Full range published in this category</small></span></div>
                      )}
                      {act.chips.length ? (
                        <div className="fr-xcat-chips">
                          {act.chips.map(t => <span key={t}>{t}</span>)}
                        </div>
                      ) : null}
                    </div>
                  </>
                ) : <div className="fr-xcat-col"><h4>Loading…</h4></div>}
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
              <span className="fr-logo"><span className="fr-logo-mark">ZB</span><span>ZHEN<b>GBA</b></span></span>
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
