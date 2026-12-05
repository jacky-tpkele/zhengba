import PageHero from '../components/common/PageHero';
import SectionHead from '../components/common/SectionHead';
import CtaBand from '../components/common/CtaBand';
import { STATS } from '../data/site';

const CHAPS = [
  ['I', 'Manufacturing roots', 'Founded in 2004. Brass working, mold making and precision assembly grew into complete faucet, valve, shower and accessory production lines.'],
  ['II', 'Certified for the world', 'Products tested and certified to the standards each market requires: cUPC, CE, WRAS, WaterMark and SASO coverage across the range.'],
  ['III', 'Where our clients are', 'Local brand operators in 50+ countries and more than 600 brand stores and brand zones serving trade buyers on their own ground.'],
  ['IV', 'One brand, one container', 'The three-layer product system — control and supply, comfort and experience, hygiene and fixtures — delivered under the ZHENGBA name.'],
];

const CERTS = [
  ['cUPC', 'Plumbing product certification for the United States and Canada.'],
  ['CE', 'European conformity marking for construction and plumbing goods.'],
  ['WRAS', 'UK water regulations approval for materials in contact with drinking water.'],
  ['WaterMark', 'Australian and New Zealand product certification for water efficiency and safety.'],
  ['SASO', 'Saudi Arabian standards conformity for market access.'],
];


export default function AboutPage() {
  return (
    <>
      <PageHero
        kicker="About ZHENGBA"
        title="Twenty-two years behind one water space."
        lead="An integrated bathroom hardware manufacturer: R&D, industrial design, mold making, production, quality control, global trade and brand operation — under one roof and one brand."
        img="/assets/images/ph/ab-hero.svg"
        crumb="About"
      />
      <section className="fr-sec" data-component="about-story">
        <div className="fr-w fr-split">
          <div>
            <SectionHead kicker="Who we are" title="A factory first. An export operator since day one." />
            <p>
              ZHENGBA was founded in 2004 as a brass hardware workshop and grew into a full-line sanitary
              hardware manufacturer. Two production bases cover 52,000 square meters, running mold making,
              brass casting, machining, polishing, PVD coating, assembly and packing under one quality system.
            </p>
            <p>
              Today the catalogue carries 699 models online across faucets and hardware, valves, drains, hoses,
              showers, bathroom accessories and vanity cabinets — sold in 175 countries and regions through local
              brand operators, brand stores and project channels.
            </p>
            <p>
              Most overseas clients do not need six suppliers. They need one partner who understands the whole
              water space. That is the role ZHENGBA plays.
            </p>
          </div>
          <div className="fr-photo">
            <img src="/assets/images/ph/ab-factory.svg" alt="Factory overview — image slot" loading="lazy" />
          </div>
        </div>
      </section>
      <section className="fr-sec fr-warm" data-component="about-numbers">
        <div className="fr-w">
          <div className="fr-stats-in">
            {STATS.map(s => (
              <div key={s.s}><b>{s.b}</b><span>{s.s}</span></div>
            ))}
          </div>
        </div>
      </section>
      <section className="fr-sec" data-component="about-chapters">
        <div className="fr-w">
          <SectionHead kicker="Our story" title="Twenty-two years, four chapters" center />
          <div className="fr-chaps">
            {CHAPS.map(([n, h, p]) => (
              <div className="fr-chap" key={n}>
                <b>{n}</b>
                <h4>{h}</h4>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="fr-sec fr-warm" data-component="about-certs">
        <div className="fr-w">
          <SectionHead kicker="Certification" title="Approved where our clients sell" lead="Market-access certification is treated as part of product development, not an afterthought." center />
          <div className="fr-certgrid">
            {CERTS.map(([b, s]) => (
              <div className="fr-cert" key={b}><b>{b}</b><small>{s}</small></div>
            ))}
          </div>
        </div>
      </section>
      <section className="fr-sec" data-component="about-footprint">
        <div className="fr-w fr-split">
          <div className="fr-photo">
            <img src="/assets/images/ph/ab-map.svg" alt="Global footprint map — image slot" loading="lazy" />
          </div>
          <div>
            <SectionHead kicker="Global footprint" title="Present in the markets that matter" />
            <p>
              ZHENGBA works through local brand operators rather than long distance selling. Operators keep
              stock, speak the language and service the product. The factory supports them with certification
              files, store design, training and a continuous flow of new models.
            </p>
            <p>
              From the Middle East to Latin America, Southeast Asia to Africa — each market gets the finishes,
              fittings and paperwork its plumbing code expects.
            </p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}