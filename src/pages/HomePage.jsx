import { useCatalog } from '../lib/catalog';
import Hero from '../components/home/Hero';
import AboutTeaser from '../components/home/AboutTeaser';
import ProductTiles from '../components/home/ProductTiles';
import OneContainer from '../components/home/OneContainer';
import QualityBand from '../components/home/QualityBand';
import ShowroomBand from '../components/home/ShowroomBand';
import NewsBand from '../components/home/NewsBand';
import CtaBand from '../components/common/CtaBand';

export default function HomePage() {
  const { catalog, loading, error } = useCatalog();
  const site = catalog ? catalog.site : {};
  if (error) return <div className="fr-w fr-ph"><p>Failed to load catalog: {error}</p></div>;
  return (
    <div style={{ paddingTop: 0 }}>
      <Hero image={site['hero-home']} />
      <div id="about" style={{ paddingTop: '56px' }}>
        <AboutTeaser image={site.about} />
      </div>
      <ProductTiles site={site} catalog={loading ? null : catalog} />
      <OneContainer image={site.one} />
      <QualityBand />
      <ShowroomBand image={site.showroom} />
      <NewsBand />
      <CtaBand />
    </div>
  );
}
