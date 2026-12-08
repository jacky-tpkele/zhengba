import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import PageHero from '../components/common/PageHero';
import SectionHead from '../components/common/SectionHead';
import CtaBand from '../components/common/CtaBand';
import { InquiryLink } from '../components/common/Inquiry';
import { useSeo, useJsonLd, siteOrigin } from '../lib/seo';
import {
  SITE_IMG, PRODUCT_IMG, SEO, SECTIONS, FILTERS, QUICK, REFERENCES,
  DISCLAIMER, OEM_CHIPS, OEM_EXAMPLES, SUPPORT, MANUFACTURING, FAQ,
} from '../data/projects';

const PROJECT_PURPOSE = 'Project / BoQ';
const OEM_PURPOSE = 'OEM / ODM program';

/** Keep the conversation context when a CTA hands the visitor to the form. */
function inquiry(to, ref) {
  return '/contact?purpose=' + encodeURIComponent(to) + (ref ? '&ref=' + encodeURIComponent(ref) : '');
}

const projectInquiry = (ref) => inquiry(PROJECT_PURPOSE, ref);
const oemInquiry = (ref) => inquiry(OEM_PURPOSE, ref);

function ReferenceCard({ r }) {
  const productHref = r.slug ? '/products/' + r.slug : null;
  return (
    <article className="fr-pr-card">
      <div className="fr-pr-fig">
        <img src={r.image} alt={r.alt} width="1586" height="992" loading="lazy" decoding="async" />
        <span className="fr-pr-badge">Reference illustration</span>
        {productHref ? (
          <Link className="fr-pr-thumb" to={productHref} aria-label={'Open the ' + r.model + ' ' + r.product + ' product page'}>
            <img src={PRODUCT_IMG + r.slug + '.webp'} alt="" width="120" height="120" loading="lazy" decoding="async" />
          </Link>
        ) : null}
      </div>
      <div className="fr-pr-body">
        <div className="fr-pr-meta">
          <span>{r.place}</span>
          {r.year ? <span>{r.year}</span> : null}
        </div>
        <h3>{r.type}</h3>
        <p className="fr-pr-focus">{r.focus}</p>
        <div className="fr-pr-spec">
          <b>{r.model}</b>
          <span>{r.product}</span>
        </div>
        <div className="fr-pr-acts">
          {productHref
            ? <Link to={productHref}>View product <i aria-hidden="true">→</i></Link>
            : <span className="fr-pr-muted">SKU to be confirmed</span>}
          <InquiryLink to={projectInquiry(r.place + ' — ' + r.type + ' (' + r.model + ')')}>Request this specification <i aria-hidden="true">→</i></InquiryLink>
        </div>
      </div>
    </article>
  );
}

export default function CasesPage() {
  const [filter, setFilter] = useState('all');
  const [active, setActive] = useState(SECTIONS[0].id);
  const [oemPreview, setOemPreview] = useState(null);

  /* Each capability chip opens its image in the left column on hover / focus. */
  const OEM_PREVIEWS = {
    'Laser branding': { src: SITE_IMG + 'oem-laser-branding.webp', alt: 'Laser marking a gunmetal basin mixer clamped on a stainless jig' },
    'Custom packaging': { src: SITE_IMG + 'oem-custom-packaging.webp', alt: 'Gunmetal basin mixer nested in a fitted retail gift box with hoses' },
    'Multilingual manuals': { src: SITE_IMG + 'oem-multilingual-manuals.webp', alt: 'English, German and French shower installation manuals with fittings' },
    'Spare parts & shipment planning': { src: SITE_IMG + 'oem-spare-parts-shipment.webp', alt: 'Spare parts sorted in trays beside export cartons and a packing checklist' },
  };

  useSeo({ title: SEO.title, desc: SEO.desc, path: '/cases', image: siteOrigin() + SEO.image });

  const ldBreadcrumb = useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: siteOrigin() + '/' },
      { '@type': 'ListItem', position: 2, name: 'Projects', item: siteOrigin() + '/cases' },
    ],
  }), []);
  const ldFaq = useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }), []);
  const ldProducts = useMemo(() => ({
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'ZHENGBA catalogue products referenced for bathroom projects',
    itemListElement: REFERENCES.filter(r => r.slug).map((r, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: r.model + ' ' + r.product,
      url: siteOrigin() + '/products/' + r.slug,
    })),
  }), []);

  useJsonLd('cases-breadcrumb', ldBreadcrumb);
  useJsonLd('cases-faq', ldFaq);
  useJsonLd('cases-products', ldProducts);

  const shown = useMemo(
    () => (filter === 'all' ? REFERENCES : REFERENCES.filter(r => r.segment === filter)),
    [filter]
  );
  const countOf = (id) => (id === 'all' ? REFERENCES.length : REFERENCES.filter(r => r.segment === id).length);

  /* Highlight the in-page navigation as the reader moves down the page. */
  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        raf = 0;
        const headerH = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72;
        const line = headerH + 130;
        let current = SECTIONS[0].id;
        for (const s of SECTIONS) {
          const el = document.getElementById(s.id);
          if (el && el.getBoundingClientRect().top <= line) current = s.id;
        }
        setActive(current);
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <PageHero
        kicker="Projects & OEM / ODM"
        title="Designed for water. Built for projects."
        lead="From precision-made shower systems and faucets to coordinated bathroom accessories, we help distributors, hospitality developments and residential programs select, customise and document the right package."
        img={SITE_IMG + 'global-showroom-panorama.webp'}
        imgAlt="ZHENGBA Wenzhou showroom panorama — the full shower, faucet and accessory range staged for project specification"
        crumb="Projects"
        overlay
        actions={
          <>
            <InquiryLink className="fr-btn fr-btn-p" to={projectInquiry()}>Discuss your project</InquiryLink>
            <a className="fr-btn fr-btn-line" href="#references">Explore references</a>
          </>
        }
      />

      {/* A four-step orientation strip: a buyer lands here with a job to do. */}
      <section className="fr-sec fr-pr-quick-sec" data-component="projects-quick">
        <div className="fr-w">
          <div className="fr-pr-quick">
            {QUICK.map(q => (
              <a className="fr-pr-quick-i" href={q.to} key={q.no}>
                <span className="fr-pr-quick-no">{q.no}</span>
                <strong>{q.t}</strong>
                <p>{q.d}</p>
                <span className="fr-pr-quick-go" aria-hidden="true">↗</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="fr-pr-shell">
        {/* Reuses the site's proven sticky bar (pinned state + active pill). */}
        <nav className="fr-pd-sub fr-pr-nav" aria-label="On this page" data-component="projects-nav">
          {SECTIONS.map(s => (
            <a key={s.id} href={'#' + s.id} className={active === s.id ? 'on' : ''} aria-current={active === s.id ? 'true' : undefined}>{s.label}</a>
          ))}
          <InquiryLink className="fr-pr-nav-cta" to={projectInquiry()}>Discuss a project →</InquiryLink>
        </nav>

        <section id="references" className="fr-sec fr-pr-sec" data-component="projects-references">
          <div className="fr-w">
            <SectionHead
              kicker="Featured project references"
              title="Six briefs, one supply partner"
              lead="Filter by application. Each reference shows the brief, the model and — where a live catalogue SKU exists — a direct link to the product page."
            />
            <div className="fr-pr-filters" role="group" aria-label="Filter references by application">
              {FILTERS.map(f => (
                <button
                  key={f.id}
                  type="button"
                  className={'fr-pr-filter' + (filter === f.id ? ' on' : '')}
                  aria-pressed={filter === f.id}
                  onClick={() => setFilter(f.id)}
                >
                  {f.label}<span>{countOf(f.id)}</span>
                </button>
              ))}
            </div>
            <div className="fr-pr-grid">
              {shown.map(r => <ReferenceCard key={r.id} r={r} />)}
            </div>
            <aside className="fr-pr-note">
              <span aria-hidden="true">i</span>
              <p>{DISCLAIMER}</p>
            </aside>
          </div>
        </section>

        <section id="oem" className="fr-sec fr-warm fr-pr-sec" data-component="projects-oem">
          <div className="fr-w">
            <SectionHead
              kicker="OEM / ODM"
              title="Customised for your market."
              lead="From product finishes and laser branding to multilingual manuals, retail packaging and shipment planning — tailor a supply program to the way you actually sell."
            />
            <div className="fr-pr-oem">
              <div className="fr-pr-oem-left">
                <h3>What we can coordinate</h3>
                <p>
                  A brand program is more than a logo on a box. We work through the finish, the marking,
                  the retail carton, the manual language and the spare-parts plan before an order is
                  released, so what lands in your market matches what was agreed.
                </p>
                <ul className="fr-pr-chips">
                  {OEM_CHIPS.map(c => (
                    <li
                      key={c}
                      className={oemPreview === c ? 'is-active' : ''}
                      role="button"
                      tabIndex={0}
                      aria-pressed={oemPreview === c}
                      onMouseEnter={() => setOemPreview(c)}
                      onMouseLeave={() => setOemPreview(null)}
                      onFocus={() => setOemPreview(c)}
                      onBlur={() => setOemPreview(null)}
                      onClick={() => setOemPreview(c)}
                    >{c}</li>
                  ))}
                </ul>
                <div className="fr-pr-oem-cta">
                  <InquiryLink className="fr-link" to={oemInquiry('OEM / ODM program enquiry')}>Request an OEM / ODM quote →</InquiryLink>
                  <p className="fr-pr-fine">
                    Minimum quantities, labelling and e-commerce preparation are confirmed per program —
                    we do not publish blanket commercial terms on this site.
                  </p>
                  {oemPreview ? (
                    <figure className="fr-pr-oem-fly" key={oemPreview}>
                      <img src={OEM_PREVIEWS[oemPreview].src} alt={OEM_PREVIEWS[oemPreview].alt} loading="lazy" decoding="async" />
                    </figure>
                  ) : null}
                </div>
              </div>
              <div className="fr-pr-oem-list">
                {OEM_EXAMPLES.map(x => (
                  <div className="fr-pr-oem-row" key={x.id}>
                    <div className="fr-pr-oem-market">
                      <b>{x.market}</b>
                      <small>{x.channel}</small>
                    </div>
                    <p>{x.service}</p>
                    <div className="fr-pr-oem-model">
                      <small>{x.model}</small>
                      {x.slug
                        ? <Link to={'/products/' + x.slug}>View product →</Link>
                        : <InquiryLink to={oemInquiry(x.market + ' — ' + x.channel)}>Enquire →</InquiryLink>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="support" className="fr-sec fr-pr-sec" data-component="projects-support">
          <div className="fr-w">
            <SectionHead
              kicker="Engineering support"
              title="From specification to installation."
              lead="Share your model list, project drawings, finish preferences and packaging requirements. Our team reviews product selection, technical documentation and customisation options with you."
            />
            <div className="fr-pr-support">
              <div>
                <ul className="fr-feats">
                  {SUPPORT.services.map(s => <li key={s}>{s}</li>)}
                </ul>
                <InquiryLink className="fr-link" to={projectInquiry('Technical information request')}>Request technical information →</InquiryLink>
                <p className="fr-pr-fine">
                  Drawings and CAD views are reference material only. Dimensional specifications and
                  certification files are supplied against the exact models in your order.
                </p>
              </div>
              <div className="fr-photo-tinted fr-pr-support-pic">
                <img src={SUPPORT.image} alt={SUPPORT.imageAlt} width="1200" height="800" loading="lazy" decoding="async" />
              </div>
            </div>
            <div className="fr-pr-steps">
              {SUPPORT.steps.map(s => (
                <div className="fr-pr-step" key={s.no}>
                  <span>{s.no}</span>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="manufacturing" className="fr-sec fr-warm fr-pr-sec" data-component="projects-manufacturing">
          <div className="fr-w fr-pr-mfg">
            <div>
              <SectionHead
                kicker="Manufacturing"
                title="Precision made. Quality focused."
                lead="This is the short version. The full ten-checkpoint loop — and the evidence behind it — lives on our Quality & R&D page."
              />
              <div className="fr-pr-mfg-points">
                {MANUFACTURING.points.map(p => (
                  <div key={p.t}>
                    <b>{p.b}</b>
                    <div><h3>{p.t}</h3><p>{p.d}</p></div>
                  </div>
                ))}
              </div>
              <div className="fr-pr-mfg-links">
                <Link className="fr-link" to="/quality">The full quality loop →</Link>
                <Link className="fr-link" to="/showroom">Visit the Wenzhou showroom →</Link>
                <Link className="fr-link" to="/products">Browse the catalogue →</Link>
              </div>
            </div>
            <div className="fr-photo-tinted fr-pr-mfg-pic">
              <img src={MANUFACTURING.image} alt={MANUFACTURING.imageAlt} width="1200" height="800" loading="lazy" decoding="async" />
            </div>
          </div>
        </section>

        <section id="faq" className="fr-sec fr-pr-sec" data-component="projects-faq">
          <div className="fr-w fr-pr-faq">
            <div>
              <SectionHead kicker="Questions" title="Before you send the brief" />
              <div className="fr-pr-faq-list">
                {FAQ.map(f => (
                  <details className="fr-pr-faq-i" key={f.q}>
                    <summary>{f.q}<span aria-hidden="true">+</span></summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </div>
            <aside className="fr-pr-faq-side">
              <span className="fr-shead-en">Still deciding?</span>
              <h3>Talk to the project desk.</h3>
              <p>Tell us where the project is, what the rooms need and when it has to land. We will come back with a specification, not a brochure.</p>
              <InquiryLink className="fr-btn fr-btn-p" to={projectInquiry()}>Start a project inquiry</InquiryLink>
              <small>Replies within 2 business days.</small>
            </aside>
          </div>
        </section>
      </div>

      <CtaBand
        title="Let's build your next bathroom project."
        text="Tell us your project location, required quantities, product models, finish preferences and target delivery date. We'll help you review a suitable supply solution."
        primary={{ to: projectInquiry(), label: 'Discuss your project' }}
        secondary={{ to: '/products', label: 'Browse products' }}
      />
    </>
  );
}
