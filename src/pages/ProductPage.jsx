import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowRight, Share2, Check } from 'lucide-react';
import { useCatalog } from '../lib/catalog';
import { useSeo, useJsonLd, siteOrigin } from '../lib/seo';
import Breadcrumb from '../components/common/Breadcrumb';
import ProductCard from '../components/common/ProductCard';
import SectionHead from '../components/common/SectionHead';
import CtaBand from '../components/common/CtaBand';
import { InquiryLink } from '../components/common/Inquiry';

function Share({ label }) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const onDoc = e => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, []);
  const copy = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 1600); } catch (e) { setCopied(false); }
  };
  const native = async () => {
    if (navigator.share) { try { await navigator.share({ title: label, url: window.location.href }); } catch (e) { /* cancelled */ } }
    else setOpen(false);
  };
  return (
    <div className="fr-share" ref={ref}>
      <button type="button" aria-expanded={open} onClick={() => setOpen(o => !o)}>
        <Share2 size={16} aria-hidden="true" /> Share
      </button>
      {open ? (
        <div className="fr-share-pop">
          <button type="button" onClick={copy}>{copied ? <span><Check size={14} style={{display:'inline'}} /> Link copied</span> : 'Copy link'}</button>
          <button type="button" onClick={native}>Share…</button>
        </div>
      ) : null}
    </div>
  );
}

export default function ProductPage() {
  const params = useParams();
  const { catalog, loading, error } = useCatalog();
  const [pic, setPic] = useState(0);
  useEffect(() => { setPic(0); }, [params.slug]);
  const p = catalog ? catalog.byProdSlug(params.slug) : null;
  const seoCat = p && catalog ? (p.c ? catalog.byCatSlug(p.c) : catalog.byCatSlug(p.g)) : null;
  const alias = catalog && !p ? catalog.aliasOf(params.slug) : null;
  useSeo({
    title: p ? p.m + ' ' + p.n + (seoCat ? ' — ' + seoCat.label : '') + ' | ZHENGBA' : undefined,
    desc: p ? (p.descList && p.descList.length ? p.descList.slice(0, 2).join('. ') : (p.n + ' ' + p.m + ' by ZHENGBA' + (seoCat ? ', ' + seoCat.label : ''))) : undefined,
    path: '/products/' + (p ? p.s : params.slug),
  });

  // Product + breadcrumb structured data. Memoised so the effect that injects
  // the <script> tag does not tear it down and rebuild it on every render.
  const ldProduct = useMemo(() => {
    if (!p) return null;
    const origin = siteOrigin();
    const record = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: p.n + ' ' + p.m,
      sku: p.m,
      mpn: p.m,
      url: origin + '/products/' + p.s,
      brand: { '@type': 'Brand', name: 'ZHENGBA' },
      manufacturer: {
        '@type': 'Organization',
        name: 'Wenzhou Zhengba Sanitary Ware Co., Ltd.',
        url: origin + '/',
      },
    };
    if (seoCat) record.category = seoCat.label;
    if (p.img && p.img.length) record.image = p.img.map(i => origin + i);
    // pts is the spec sheet, e.g. ["Material", "Solid Brass Body"].
    if (p.pts && p.pts.length) {
      record.additionalProperty = p.pts.map(([name, value]) => ({
        '@type': 'PropertyValue', name, value,
      }));
    }
    return record;
  }, [p, seoCat]);
  useJsonLd('product', ldProduct);

  const ldBreadcrumb = useMemo(() => {
    const origin = siteOrigin();
    const items = [
      { '@type': 'ListItem', position: 1, name: 'Home', item: origin + '/' },
      { '@type': 'ListItem', position: 2, name: 'Products', item: origin + '/products' },
    ];
    if (seoCat) {
      items.push({
        '@type': 'ListItem',
        position: 3,
        name: seoCat.label,
        item: origin + '/products/category/' + seoCat.slug,
      });
    }
    if (p) {
      items.push({
        '@type': 'ListItem',
        position: items.length + 1,
        name: p.n + ' ' + p.m,
        item: origin + '/products/' + p.s,
      });
    }
    return { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: items };
  }, [p, seoCat]);
  useJsonLd('product-breadcrumb', ldBreadcrumb);

  if (error) return <div className="fr-w fr-ph"><p>Failed to load catalog: {error}</p></div>;
  if (loading) return <div className="fr-w fr-ph" style={{ paddingTop: 160 }}><p>Loading product…</p></div>;
  if (alias) return <Navigate to={'/products/' + alias} replace />;
  if (!p) return (
    <div className="fr-w fr-ph" style={{ paddingTop: 160 }}>
      <div className="fr-ph-card">
        <h2>Product not found</h2>
        <p>The model you are looking for is not in the online catalog.</p>
        <Link className="fr-btn fr-btn-p" to="/products">Browse Products</Link>
      </div>
    </div>
  );
  const cat = p.c ? catalog.byCatSlug(p.c) : null;
  const top = catalog.byCatSlug(p.g);
  const imgs = p.img && p.img.length ? p.img : ['/assets/images/placeholder.svg'];
  const related = catalog.related(p, 4);
  const seriesMeta = p.series ? catalog.seriesBySlug(p.series) : null; // seriesRowFix

  return (
    <>
      <section className="fr-dt" data-component="product-detail">
        <div className="fr-w">
          <div className="fr-dt-crumb">
            <Breadcrumb
              dark={false}
              items={[
                { to: '/products', label: 'Products' },
                ...(top && cat ? [{ to: '/products/category/' + top.slug, label: top.label }] : []),
                ...(cat ? [{ to: '/products/category/' + cat.slug, label: cat.label }] : []),
                { label: p.n },
              ]}
            />
          </div>
          <div className="fr-dt-top">
            <div>
              <div className="fr-dt-pic">
                <img src={imgs[Math.min(pic, imgs.length - 1)]} alt={p.n + ' ' + p.m} />
              </div>
              {imgs.length > 1 ? (
                <div className="fr-dt-thumbs" role="tablist" aria-label="Product images">
                  {imgs.map((u, i) => (
                    <button key={u} type="button" role="tab" aria-selected={i === pic} aria-label={'Image ' + (i + 1)} className={i === pic ? 'on' : ''} onClick={() => setPic(i)}>
                      <img src={u} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
            <div>
              {cat ? <Link className="fr-dt-cat" to={'/products/category/' + cat.slug}>{cat.label}</Link> : null}
              <h1>{p.n}{p.isNew ? <span className="fr-new">NEW</span> : null}</h1>
              <p className="fr-dt-sku">Model: {p.m}</p>
              {(p.pts && p.pts.length) || seriesMeta ? (
                <div className="fr-dt-points">
                  <h2>Key Points</h2>
                  <dl>
                    {(p.pts || []).concat(seriesMeta && !(p.pts || []).some(x => x[0] === 'Series') ? [['Series', seriesMeta.name]] : []).map(([k, v]) => (
                      <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                    ))}
                  </dl>
                </div>
              ) : null}
              <div className="fr-dt-btns">
                <InquiryLink className="fr-btn fr-btn-p" to={'/contact?product=' + encodeURIComponent(p.n + ' ' + p.m)}>
                  Request a Quote <ArrowRight aria-hidden="true" />
                </InquiryLink>
                <Link className="fr-btn fr-btn-line" to={cat ? '/products/category/' + cat.slug : '/products'}>More in this Category</Link>
                <Share label={p.n + ' ' + p.m} />
              </div>
            </div>
          </div>

          {p.descList || p.desc || p.pk ? (
            <div className="fr-dt-more" data-component="product-details">
              {p.descList || p.desc ? (
                <div className="fr-dt-feat">
                  <span className="fr-shead-en">Product Details</span>
                  {p.descList ? (
                    <ul className="fr-feats">
                      {p.descList.map((f, i) => <li key={i}>{f}</li>)}
                    </ul>
                  ) : <p>{p.desc}</p>}
                </div>
              ) : null}
              {p.pk ? (
                <div className="fr-dt-pack">
                  <span className="fr-shead-en">Packing &amp; Delivery</span>
                  <table className="fr-pk">
                    <tbody>
                      {Object.entries(p.pk).map(([k, v]) => (
                        <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      </section>

      {related.length ? (
        <section className="fr-sec fr-warm" data-component="related-products">
          <div className="fr-w">
            <SectionHead kicker="Related Products" title="Related Products" center />
            <div className="fr-pgrid">
              {related.map(r => <ProductCard key={r.s} product={r} />)}
            </div>
          </div>
        </section>
      ) : null}

      <script type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'http://schema.org',
            '@type': 'Product',
            name: p.n + ' ' + p.m,
            sku: p.m,
            brand: { '@type': 'Brand', name: 'ZHENGBA' },
            image: [siteOrigin() + (p.img && p.img[0] ? p.img[0] : '/assets/images/placeholder.svg')],
            category: seoCat ? seoCat.label : undefined,
            description: p.descList && p.descList.length ? p.descList.slice(0, 2).join('. ') : p.n + ' ' + p.m + ' by ZHENGBA',
          }),
        }} />
      <CtaBand />
    </>
  );
}
