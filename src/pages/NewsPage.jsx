import PageHero from '../components/common/PageHero';
import SectionHead from '../components/common/SectionHead';
import CtaBand from '../components/common/CtaBand';
import { Link } from 'react-router-dom';

const TOPICS = ['Company', 'Products', 'Certification', 'Exhibitions', 'Markets'];

import { useSeo } from '../lib/seo';
export default function NewsPage() {
  useSeo({ title: "Newsroom | ZHENGBA Sanitary Ware", desc: "New models, certifications, exhibitions and market openings from ZHENGBA." });
  return (
    <>
      <PageHero
        kicker="Newsroom"
        title="News from the floor and the field."
        lead="New models, certifications, exhibitions and market openings — published here as they happen."
        img="/assets/images/site/01-showroom-overview.webp"
        crumb="News"
      />
      <section className="fr-sec" data-component="news-feature">
        <div className="fr-w">
          <SectionHead kicker="Featured" title="Next announcement" />
          <div className="fr-split" style={{ alignItems: 'stretch' }}>
            <div className="fr-photo">
              <img src="/assets/images/site/06-shower-systems.webp" alt="ZHENGBA shower systems gallery" loading="lazy" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span className="fr-shead-en">Story in preparation</span>
              <h3 style={{ marginBottom: 14 }}>This slot carries the next ZHENGBA announcement.</h3>
              <p>
                The newsroom is being stocked: seasonal new-model launches, certification milestones,
                exhibition dates (Canton Fair, Kitchen & Bath exhibitions) and new operator openings will
                appear here with photos and short read-outs.
              </p>
              <p style={{ color: 'var(--color-muted)', fontSize: 14 }}>
                Want to be notified when a story goes live? Send a message through the contact page — the
                newsroom list is maintained there.
              </p>
              <Link className="fr-link" to="/contact" style={{ marginTop: 8 }}>Contact the newsroom →</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="fr-sec fr-warm" data-component="news-list">
        <div className="fr-w">
          <SectionHead kicker="All topics" title="What gets published here" />
          <div className="fr-nlist">
            {TOPICS.map(t => (
              <div className="fr-nrow" key={t}>
                <small>{t}</small>
                <h4>Entry coming soon — this row becomes the latest {t.toLowerCase()} story.</h4>
                <span>—</span>
              </div>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}