import Link from 'next/link';
import SectionHead from '../common/SectionHead';

const ITEMS = [
  ['Product Presentation', 'The full product range and complete store mock-ups: the three-layer product system in one visit.'],
  ['Brand Management', 'One source of truth for visual identity, product standards and packaging materials.'],
  ['Distributor Support', 'Distributor onboarding, regional market strategy and store opening programs.'],
  ['Certification Services', 'Patent documentation, standards conformity files and market-access support prepared with your order.'],
];

export default function ShowroomBand({ image }) {
  return (
    <section className="fr-sec" data-component="showroom-band">
      <div className="fr-w">
        <div className="fr-show-head">
          <SectionHead
            kicker="Global Showroom"
            title="Global Showroom"
            lead="The full product range and complete store mock-ups, open by appointment in Wenzhou."
          />
          <Link className="fr-btn fr-btn-line" href="/showroom">
            Learn More
          </Link>
        </div>
        <div className="fr-show-pic">
          <img src={image || '/assets/images/placeholder.svg'} alt="ZHENGBA global showroom" loading="lazy" />
        </div>
        <div className="fr-show-fn">
          {ITEMS.map(([h, p]) => (
            <div key={h}>
              <h4>{h}</h4>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
