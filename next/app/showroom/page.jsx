import Link from 'next/link';
import PageHero from '../../components/common/PageHero';
import SectionHead from '../../components/common/SectionHead';
import CtaBand from '../../components/common/CtaBand';
import { buildMetadata } from '../../lib/seo';

export const metadata = buildMetadata({
  title: 'Global Showroom — Wenzhou | ZHENGBA',
  description: 'The full ZHENGBA range staged with working water and light, open by appointment in Wenzhou.',
  path: '/showroom',
});

const IMG = '/assets/images/site/';

const FN = [
  ['Product presentation', 'The full catalogue in physical form — faucets, valves, showers, accessories and cabinets, staged by category and price tier.'],
  ['Brand management', 'One source of truth for visual identity, display standards, packaging and promotional material for every operator.'],
  ['Distributor support', 'Onboarding, range selection for your market, store layout planning and opening programs, run with you before the first container.'],
  ['Certification services', 'Patent files, standards documentation and market-access support prepared alongside your order.'],
];

const ZONES = [
  ['01-showroom-overview.webp', 'Central aisle — the full range staged by category'],
  ['04-faucets-and-accessories.webp', 'Faucet and hardware wall in chrome and warm gold finishes'],
  ['02-shower-accessories.webp', 'Shower accessories and hand-shower display wall'],
  ['03-ceramic-sanitary-ware.webp', 'Ceramic sanitary ware gallery with illuminated mirrors'],
];

export default function ShowroomPage() {
  return (
    <>
      <PageHero
        kicker="Global Showroom"
        title="The catalogue you can turn on."
        lead="Our showroom in Wenzhou stages the complete range with working water and light — the fastest way to build a container plan, or a store plan."
        img={IMG + '06-shower-systems.webp'}
        crumb="Global Showroom"
      />
      <section className="fr-sec" data-component="showroom-gallery">
        <div className="fr-w">
          <SectionHead
            kicker="Visit"
            title="Inside the showroom"
            lead="The full range staged zone by zone — from shower systems and faucet walls to ceramics and a fully fitted bathroom mock-up."
          />
          <div className="fr-gallery">
            {ZONES.map(([z, alt]) => (
              <div className="fr-photo" key={z}>
                <img src={IMG + z} alt={alt} loading="lazy" />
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
              <img
                src={IMG + '05-shower-rooms.webp'}
                alt="Fully fitted bathroom mock-up with shower enclosure and twin basins"
                loading="lazy"
              />
            </div>
            <div>
              <SectionHead kicker="For operators" title="Walk out with a plan, not a folder" />
              <p>
                Most visiting distributors leave with a market assortment plan: the models that fit their price tiers, the finishes
                their market prefers and the certification files their code requires — discussed across the table while the
                products run in front of you.
              </p>
              <Link className="fr-link" href="/contact">
                Arrange a visit →
              </Link>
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
              <small>
                No. 515 Binhai 15th Road, Xinghai Street, Longwan District, Wenzhou, Zhejiang, China
              </small>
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
