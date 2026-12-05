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
  const plain = isPlainPath(location.pathname);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setDrawer(false); }, [location.pathname]);
  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [drawer]);

  const over = !plain && !scrolled;
  const cls = 'fr-header' + (over ? ' is-over' : '') + (over ? '' : ' is-scrolled');

  return (
    <header className={cls} data-component="site-header">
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
                <li key={item.to} className={on ? 'on' : ''}>
                  <Link to={item.to}>{item.label}{item.drop || item.mega ? <ChevronDown className="fr-caret" aria-hidden="true" /> : null}</Link>
                  {item.drop ? (
                    <div className="fr-drop">
                      <div>
                        {item.drop.map(d => <Link key={d.to} to={d.to}>{d.label}</Link>)}
                      </div>
                    </div>
                  ) : null}
                  {item.mega ? (
                    <div className="fr-drop fr-drop-mega">
                      {TOPS.map(t => (
                        <div className="fr-mg-col" key={t.slug}>
                          <Link className="fr-mg-top" to={'/products/category/' + t.slug}>{t.label}</Link>
                          {(catalog ? catalog.subsOf(t.slug) : []).map(s => (
                            <Link className="fr-mg-sub" key={s.slug} to={'/products/category/' + s.slug}>{s.label}</Link>
                          ))}
                        </div>
                      ))}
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
          <button type="button" className="fr-burger" aria-label="Open menu" aria-expanded={drawer} onClick={() => setDrawer(true)}>
            <span /><span /><span />
          </button>
        </div>
      </div>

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
