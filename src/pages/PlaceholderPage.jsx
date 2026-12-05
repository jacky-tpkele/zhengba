import { useLocation } from 'react-router-dom';
import Breadcrumb from '../components/common/Breadcrumb';

const PAGES = {
  about: { title: 'About ZHENGBA', kicker: 'About', note: 'Company profile, milestones and honors will be published in this section. The full product system is already online.' },
  quality: { title: 'Quality & R&D', kicker: 'Quality', note: 'The quality system, testing standards and certification documents will be published in this section.' },
  showroom: { title: 'Global Showroom', kicker: 'Showroom', note: 'Showroom photos, visiting information and booking will be published in this section.' },
  cases: { title: 'Projects', kicker: 'Projects', note: 'Project cases and references will be published in this section.' },
  news: { title: 'Press & News', kicker: 'News', note: 'Company news and media coverage will be published in this section.' },
  contact: { title: 'Contact Us', kicker: 'Contact', note: 'Contact channels for sales, service and showroom visits will be published here. Product inquiries can be started from any product page with “Request a Quote”.' },
};

export default function PlaceholderPage({ page }) {
  const location = useLocation();
  const meta = PAGES[page] || { title: 'Coming soon', kicker: 'Info', note: 'This section is being prepared.' };
  const productName = new URLSearchParams(location.search).get('product');
  return (
    <>
      <section className="fr-phero plain" data-component="page-banner">
        <div className="fr-w fr-phero-in">
          <span className="fr-shead-en">{meta.kicker}</span>
          <h1>{meta.title}</h1>
          <Breadcrumb dark items={[{ label: meta.title }]} />
        </div>
      </section>
      <section className="fr-sec fr-ph" data-component="placeholder-content">
        <div className="fr-w">
          <div className="fr-ph-card">
            <h2>Section under construction</h2>
            <p>{meta.note}</p>
            {productName ? <p><b>Inquiring about:</b> {productName}</p> : null}
            <Link className="fr-btn fr-btn-p" to="/products">Browse Products</Link>
          </div>
        </div>
      </section>
    </>
  );
}
