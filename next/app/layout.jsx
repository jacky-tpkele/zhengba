import './globals.css';
import Header from '../components/header/Header';
import Footer from '../components/footer/Footer';
import ClientBoot from '../components/ClientBoot';
import { InquiryProvider } from '../components/common/Inquiry';
import { getCatalog } from '../lib/catalog';
import { TOPS } from '../data/site';
import { SITE_NAME, SITE_ORIGIN, DEFAULT_OG_IMAGE, ORGANIZATION_LD, jsonLdScript } from '../lib/seo';

export const metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: {
    default: 'ZHENGBA — Space Aluminium Sanitary Ware | Faucets, Showers & Accessories',
  },
  description:
    'Wenzhou Zhengba Sanitary Ware Co., Ltd. — high-end space aluminium faucets, showers and bathroom hardware since 2012, from our own factories in Wenzhou and Guizhou.',
  icons: { icon: '/favicon.svg' },
  openGraph: {
    siteName: SITE_NAME,
    type: 'website',
    locale: 'en_US',
    images: [{ url: DEFAULT_OG_IMAGE }],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }) {
  const catalog = getCatalog();

  // Everything the header and footer need, precomputed on the server so no
  // client component ever fetches the catalogue.
  const nav = {
    total: catalog.products.length,
    catCount: catalog.cats.filter((c) => !c.top || c.count > 0).length,
    tops: TOPS.map((t) => ({
      slug: t.slug,
      label: t.label,
      count: (catalog.byCatSlug(t.slug) || {}).count || 0,
    })),
    series: catalog.seriesList.map((s) => ({
      slug: s.slug,
      name: s.name,
      desc: s.desc,
      count: catalog.inSeries(s.slug).length,
    })),
    subs: TOPS.reduce((acc, t) => {
      acc[t.slug] = catalog.subsOf(t.slug).map((s) => ({ slug: s.slug, label: s.label }));
      return acc;
    }, {}),
  };

  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={jsonLdScript(ORGANIZATION_LD)} />
        <a className="fr-skip" href="#main">
          Skip to content
        </a>
        <InquiryProvider>
          <div className="min-h-screen flex flex-col">
            <ClientBoot />
            <Header nav={nav} />
            <main id="main" className="flex-grow" style={{ minHeight: '60vh' }}>
              {children}
            </main>
            <Footer nav={nav} />
          </div>
        </InquiryProvider>
      </body>
    </html>
  );
}
