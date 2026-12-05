import PageHero from '../components/common/PageHero';
import SectionHead from '../components/common/SectionHead';
import CtaBand from '../components/common/CtaBand';
import { Link } from 'react-router-dom';

const FN = [
  ['Product presentation', 'The full catalogue in physical form — faucets, valves, showers, accessories and cabinets, staged by category and price tier.'],
  ['Brand management', 'One source of truth for visual identity, display standards, packaging and promotional material for every operator.'],
  ['Distributor support', 'Onboarding, range selection for your market, store layout planning and opening programs, run with you before the first container.'],
  'Certification services', 'Patent files, standards documentation and market-access support prepared alongside your order.',
];

const ZONES = ['sh-1', 'sh-2', 'sh-3', 'sh-4'];

import { useSeo } from '../lib/seo';
export default function ShowroomPage() {
  useSeo({ title: "Global Showroom — Wenzhou | ZHENGBA", desc: "The full ZHENGBA range staged with working water and light, open by appointment in Wenzhou." });
  return (
    <>
      <PageHero
        kicker="Global Showroom"
        title="The catalogue you can turn on."
        lead="Our showroom in Wenzhou stages the complete range with working water and light — the fastest way to build a container plan, or a store plan."
        img="/assets/images/ph/sh-hero.svg"
        crumb="Global Showroom"
      />
      <section className="fr-sec" data-component="showroom-gallery">
        <div className="fr-w">
          <SectionHead kicker="Visit" title="Inside the showroom" lead="Photography of the showroom is being refreshed — the slots below mark the angles we publish." />
          <div className="fr-gallery">
            {ZONES.map((z, i) => (
              <div className="fr-photo" key={z}>
                <img src={`/assets/images/ph/${z}.svg`} alt={`Showroom zone ${i + 1} — image slot`} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="fr-sec fr-warm" data-component="showroom-functions">
        <div className="fr-w">
          <SectionHead kicker="What it does" title="More than a display room" center />
          <div className="fr-info3 fr-info4">
            {FN.map(([h, p]) => (
              <div className="fr-info" key={h}>
                <h4>{h}</h4>
                <p style={{ fontSize: 14.5 }}>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="fr-sec" data-component="showroom-plan">
        <div className="fr-w">
          <div className="fr-gallery-2">
            <div className="fr-photo">
              <img src="/assets/images/ph/sh-2.svg" alt="Store mock-up — image slot" loading="lazy" />
            </div>
            <div>
              <SectionHead kicker="For operators" title="Walk out with a plan, not a folder" />
              <p>
                Most visiting distributors leave with a market assortment plan: the models that fit their
                price tiers, the finishes their market prefers and the certification files their code
                requires — discussed across the table while the products run in front of you.
              </p>
              <Link className="fr-link" to="/contact">Arrange a visit →</Link>
            </div>
          </div>
        </div>
      </section>
      <section className="fr-sec fr-warm" data-component="showroom-info">
        <div className="fr-w">
          <div className="fr-info3">
            <div className="fr-info">
              <h4>Location</h4>
              <p>Wenzhou, Zhejiang, China</p>
              <small>Detailed address will be published — use the contact page to arrange directions.</small>
            </div>
            <div className="fr-info">
              <h4>Opening hours</h4>
              <p>Mon – Sat · 9:00 – 18:00</p>
              <small>To be confirmed per visit booking.</small>
            </div>
            <div className="fr-info">
              <h4>Bookings</h4>
              <p>By appointment</p>
              <small>Send your arrival date and product interests on the contact page.</small>
            </div>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}