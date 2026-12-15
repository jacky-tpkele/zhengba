import Hero from '../components/home/Hero';
import AboutTeaser from '../components/home/AboutTeaser';
import ProductTiles from '../components/home/ProductTiles';
import OneContainer from '../components/home/OneContainer';
import QualityBand from '../components/home/QualityBand';
import ShowroomBand from '../components/home/ShowroomBand';
import BlogBand from '../components/home/BlogBand';
import CtaBand from '../components/common/CtaBand';
import { getCatalog } from '../lib/catalog';
import { TOPS } from '../data/site';
import { buildMetadata } from '../lib/seo';

export const metadata = buildMetadata({
  title: 'ZHENGBA — Space Aluminium Sanitary Ware | Faucets, Showers & Accessories',
  description:
    'Wenzhou Zhengba Sanitary Ware Co., Ltd. — high-end space aluminium faucets, showers and bathroom hardware since 2012.',
  path: '/',
});

export default function HomePage() {
  const catalog = getCatalog();
  const site = catalog.site;
  const catCounts = TOPS.reduce((acc, t) => {
    acc[t.slug] = (catalog.byCatSlug(t.slug) || {}).count || 0;
    return acc;
  }, {});

  return (
    <div style={{ paddingTop: 0 }}>
      <Hero image={site['hero-home']} />
      <div id="about" style={{ paddingTop: '56px' }}>
        <AboutTeaser image={site.about} />
      </div>
      <ProductTiles site={site} catCounts={catCounts} />
      <OneContainer image={site.one} />
      <QualityBand />
      <ShowroomBand image={site.showroom} />
      <BlogBand />
      <CtaBand />
    </div>
  );
}
