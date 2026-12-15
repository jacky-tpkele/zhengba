import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { getCatalog } from '../../../lib/catalog';
import Breadcrumb from '../../../components/common/Breadcrumb';
import ProductCard from '../../../components/common/ProductCard';
import SectionHead from '../../../components/common/SectionHead';
import CtaBand from '../../../components/common/CtaBand';
import ShareButton from '../../../components/common/ShareButton';
import { InquiryLink } from '../../../components/common/Inquiry';
import { buildMetadata, abs, SITE_ORIGIN, jsonLdScript } from '../../../lib/seo';

export function generateStaticParams() {
  return getCatalog().products.map((p) => ({ slug: p.s }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const catalog = getCatalog();
  const p = catalog.byProdSlug(slug);
  if (!p) return buildMetadata({ title: 'Product not found | ZHENGBA', noindex: true });
  const cat = p.c ? catalog.byCatSlug(p.c) : catalog.byCatSlug(p.g);
  const desc = p.descList && p.descList.length
    ? p.descList.slice(0, 2).join('. ')
    : p.n + ' ' + p.m + ' by ZHENGBA' + (cat ? ', ' + cat.label : '');
  return buildMetadata({
    title: p.m + ' ' + p.n + (cat ? ' — ' + cat.label : '') + ' | ZHENGBA',
    description: desc,
    path: '/products/' + p.s,
    image: p.img && p.img.length ? p.img[0] : undefined,
    type: 'product',
  });
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const catalog = getCatalog();
  const p = catalog.byProdSlug(slug);
  if (!p) notFound();

  const cat = p.c ? catalog.byCatSlug(p.c) : null;
  const top = catalog.byCatSlug(p.g);
  const imgs = p.img && p.img.length ? p.img : ['/assets/images/placeholder.svg'];
  const related = catalog.related(p, 4);
  const seriesMeta = p.series ? catalog.seriesBySlug(p.series) : null;

  const ldProduct = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: p.n + ' ' + p.m,
    sku: p.m,
    mpn: p.m,
    url: SITE_ORIGIN + '/products/' + p.s,
    brand: { '@type': 'Brand', name: 'ZHENGBA' },
    manufacturer: {
      '@type': 'Organization',
      name: 'Wenzhou Zhengba Sanitary Ware Co., Ltd.',
      url: SITE_ORIGIN + '/',
    },
    ...(cat ? { category: cat.label } : {}),
    ...(p.img && p.img.length ? { image: p.img.map((i) => abs(i)) } : {}),
    ...(p.pts && p.pts.length
      ? {
          additionalProperty: p.pts.map(([name, value]) => ({
            '@type': 'PropertyValue',
            name,
            value,
          })),
        }
      : {}),
  };

  const ldBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_ORIGIN + '/' },
      { '@type': 'ListItem', position: 2, name: 'Products', item: SITE_ORIGIN + '/products' },
      ...(cat
        ? [
            {
              '@type': 'ListItem',
              position: 3,
              name: cat.label,
              item: SITE_ORIGIN + '/products/category/' + cat.slug,
            },
          ]
        : []),
      {
        '@type': 'ListItem',
        position: cat ? 4 : 3,
        name: p.n + ' ' + p.m,
        item: SITE_ORIGIN + '/products/' + p.s,
      },
    ],
  };

  const points = (p.pts || []).concat(
    seriesMeta && !(p.pts || []).some((x) => x[0] === 'Series') ? [['Series', seriesMeta.name]] : []
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(ldProduct)} />
      <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(ldBreadcrumb)} />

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
                <img src={imgs[0]} alt={p.n + ' ' + p.m} />
              </div>
            </div>
            <div>
              {cat ? (
                <Link className="fr-dt-cat" href={'/products/category/' + cat.slug}>
                  {cat.label}
                </Link>
              ) : null}
              <h1>
                {p.n}
                {p.isNew ? <span className="fr-new">NEW</span> : null}
              </h1>
              <p className="fr-dt-sku">Model: {p.m}</p>
              {points.length ? (
                <div className="fr-dt-points">
                  <h2>Key Points</h2>
                  <dl>
                    {points.map(([k, v]) => (
                      <div key={k}>
                        <dt>{k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}
              <div className="fr-dt-btns">
                <InquiryLink className="fr-btn fr-btn-p" href={'/contact?product=' + encodeURIComponent(p.n + ' ' + p.m)}>
                  Request a Quote <ArrowRight aria-hidden="true" />
                </InquiryLink>
                <Link className="fr-btn fr-btn-line" href={cat ? '/products/category/' + cat.slug : '/products'}>
                  More in this Category
                </Link>
                <ShareButton label={p.n + ' ' + p.m} />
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
                      {p.descList.map((f, i) => (
                        <li key={i}>{f}</li>
                      ))}
                    </ul>
                  ) : (
                    <p>{p.desc}</p>
                  )}
                </div>
              ) : null}
              {p.pk ? (
                <div className="fr-dt-pack">
                  <span className="fr-shead-en">Packing &amp; Delivery</span>
                  <table className="fr-pk">
                    <tbody>
                      {Object.entries(p.pk).map(([k, v]) => (
                        <tr key={k}>
                          <th scope="row">{k}</th>
                          <td>{v}</td>
                        </tr>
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
              {related.map((r) => (
                <ProductCard key={r.s} product={r} />
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <CtaBand />
    </>
  );
}
