import PageHero from '../components/common/PageHero';
import SectionHead from '../components/common/SectionHead';
import CtaBand from '../components/common/CtaBand';
import { CERTS } from '../data/site';

const STEPS = [
  ['01', 'IQC — Incoming', 'Raw brass, ceramic, ABS, cartridges and packing materials enter only after incoming inspection. Material composition of metal parts is verified lot by lot before the lot reaches the floor.'],
  ['02', 'IPQC — In process', 'Patrol inspection at casting, machining, polishing, PVD plating and assembly. Torque, fit and appearance are checked against golden samples at fixed intervals during every run.'],
  ['03', 'FQC — Final & packing', 'Every faucet and valve leaves with a 100 percent pressure and leak test at 16 bar, function check and packing verification against the order BOM before container loading.'],
];

const TESTS = [
  ['Pressure & burst test', 'Static pressure up to 16 bar on every unit; burst validation on samples well beyond working pressure.'],
  ['Cartridge endurance', 'On-off cycling to 500,000 cycles on the level of faucets rated for contract use.'],
  ['Surface & corrosion evaluation', 'Plated parts assessed for adhesion and corrosion resistance against the plating specification of each finish.'],
  ['Flow & function check', 'Flow rate, spray pattern, diverter switching and temperature control verified per model specification.'],
  ['Pull & torque strength', 'Hose burst, connector pull and mounting torque validated to assembly drawings.'],
  ['Packing & transit test', 'Drop and vibration testing on retail packing and carton configurations before new packing goes live.'],
];

export default function QualityPage() {
  return (
    <>
      <PageHero
        kicker="Quality & R&D"
        title="Quality is the first product we make."
        lead="A three-stage quality system benchmarked to international sanitary ware testing standards — because a claim only counts when the report behind it does."
        img="/assets/images/ph/q-hero.svg"
        crumb="Quality & R&D"
      />
      <section className="fr-sec" data-component="quality-steps">
        <div className="fr-w">
          <SectionHead kicker="Quality system" title="Three gates before a carton is sealed" />
          <div className="fr-steps">
            {STEPS.map(([n, h, p]) => (
              <div className="fr-step" key={n}>
                <span className="fr-step-no">{n}</span>
                <h4>{h}</h4>
                <p>{p}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="fr-sec fr-warm" data-component="quality-lab">
        <div className="fr-w fr-split">
          <div>
            <SectionHead kicker="In-house laboratory" title="Tested here, not promised on paper" />
            <p>
              The factory laboratory runs the destructive and endurance program behind the catalogue:
              pressure, endurance, corrosion, flow and packing tests are executed in-house on every new
              model and repeated on sampling from production lots. Test reports travel with the products
              our distributors need for tenders and code approval.
            </p>
          </div>
          <div className="fr-photo">
            <img src="/assets/images/ph/q-lab.svg" alt="Test laboratory — image slot" loading="lazy" />
          </div>
        </div>
      </section>
      <section className="fr-sec" data-component="quality-tests">
        <div className="fr-w">
          <SectionHead kicker="Capabilities" title="What we test" center />
          <div className="fr-tests">
            {TESTS.map(([b, s]) => (
              <div className="fr-test" key={b}><b>{b}</b><small>{s}</small></div>
            ))}
          </div>
        </div>
      </section>
      <section className="fr-sec fr-warm" data-component="quality-rd">
        <div className="fr-w fr-split">
          <div>
            <SectionHead kicker="Research & development" title="Six out of ten products start in our own studio" />
            <p>
              Industrial design, mold making and product engineering sit inside the factory. More than 60
              percent of active products were developed in-house, and 17.1 percent of the annual R&D budget
              is invested in patented new products — the models competitors cannot quote against.
            </p>
            <p>
              New finishes, new functions and new price points ship every season, so distributors always
              have something the local market has not seen yet.
            </p>
          </div>
          <div>
            <SectionHead kicker="Certification" title="Standards coverage" />
            <div className="fr-certs" style={{ marginTop: 0 }}>
              {CERTS.map(c => <span key={c} style={{ color: 'var(--color-ink)', borderColor: 'var(--color-border)' }}>{c}</span>)}
            </div>
            <p style={{ marginTop: 20, color: 'var(--color-muted)', fontSize: 14 }}>
              Product-specific certificates and test reports are provided with export orders on request.
            </p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}