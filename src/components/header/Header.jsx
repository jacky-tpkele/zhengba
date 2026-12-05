import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, X } from 'lucide-react';
import { NAV, TOPS } from '../../data/site';
import { useCatalog } from '../../lib/catalog';

const SOLID_PREFIXES = ['/about', '/quality', '/showroom', '/cases', '/news', '/contact'];

function isPlainPath(pathname) {
  return SOLID_PREFIXES.some(p => pathname === p || pathname.startsWith(p + '/'));
}

export default function Header() {
  const location = useLocation();
  const { catalog } = useCatalog();
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [catalogOpen, setCatalogOpen] = useState(false);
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

  const solid = plain || scrolled || catalogOpen;
  const cls = 'fr-header' + (solid ? ' is-scrolled' : ' is-over');

  const catImage = slug => {
    if (!catalog) return '/assets/images/placeholder.svg';
    const first = catalog.inCat(slug).find(p => p.img && p.img[0] !== '/assets/images/placeholder.svg');
    return (first && first.img[0]) || '/assets/images/placeholder.svg';
  };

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
                        aria-expanded={item.mega ? catalogOpen : undefined}
                        onMouseEnter={item.mega ? () => setCatalogOpen(true) : undefined}
                        onClick={item.mega ? () => setCatalogOpen(false) : undefined}>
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
          <button type="button" className="fr-burger" aria-label={'Open menu'} aria-expanded={drawer} onClick={() => setDrawer(true)}>
            <span /><span /><span />
          </button>
        </div>
      </div>

      {catalogOpen ? (
        <div className="fr-catalog" data-component="product-catalog" onMouseEnter={() => setCatalogOpen(true)}>
          <div className="fr-w">
            <div className="fr-cg">
              {TOPS.map(top => {
                const cat = catalog ? catalog.byCatSlug(top.slug) : null;
                const subs = catalog ? catalog.subsOf(top.slug) : [];
                return (
                  <section className="fr-cg-col" key={top.slug}>
                    <div className="fr-cg-head">
                      <Link className="fr-cg-top" to={'/products/category/' + top.slug}>
                        {top.label}
                        {cat ? <small>{cat.count} models</small> : null}
                      </Link>
                      <Link className="fr-cg-all" to={'/products/category/' + top.slug}>View all →</Link>
                    </div>
                    <div className="fr-cg-cards">
                      {subs.map(s => (
                        <Link className="fr-cg-card" key={s.slug} to={'/products/category/' + s.slug}>
                          <span className="fr-cg-img"><img src={catImage(s.slug)} alt="" loading="lazy" /></span>
                          <span className="fr-cg-t">
                            <b>{s.label}</b>
                            <small>{s.count} models</small>
                          </span>
                        </Link>
                      ))}
                    </div>
                  </section>
                );
              })}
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


