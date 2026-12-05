import PageHero from '../components/common/PageHero';
import SectionHead from '../components/common/SectionHead';
import CtaBand from '../components/common/CtaBand';
import { CERTS } from '../data/site';

const STEPS = [
  ['01', 'IQC — Incoming', 'Aluminium profiles, ingots, cartridges and hardware enter only after incoming inspection — alloy composition and profile tolerances verified lot by lot.'],
  ['02', 'IPQC — In process', 'Patrol inspection at extrusion, CNC machining, polishing, anodizing/PVD and assembly. Appearance and fit are checked against sealed samples during every run.'],
  ['03', 'FQC — Final & packing', 'Every faucet, valve and shower unit passes individual pressure and leak testing, function check and packing verification against the order BOM before container loading.'],
];

const TESTS = [
  ['Anodizing & film integrity', 'Surface film thickness and adhesion verified on every anodizing batch — the base of the no-peeling, no-fading claim.'],
  ['Corrosion & humidity exposure', 'Salt-spray style exposure evaluation on plated and anodized finishes against each finish specification.'],
  ['Pressure & leak test', 'Unit-level pressure and leak testing on the final line; zero-defect packing target before shipment.'],
  ['Cycle endurance', 'Cartridge and diverter endurance cycling on new models and sampling from production lots.'],
  ['Freeze & scratch resistance', 'Anodized aluminium bodies tested for anti-freezing and anti-scratching behaviour for cold-climate markets.'],
  ['Packing & transit', 'Drop and vibration checks on retail boxes and carton configurations before new packing goes live.'],
];

import { useSeo } from '../lib/seo';
export default function QualityPage() {
  useSeo({ title: "Quality & R&D — 200+ Patents | ZHENGBA", desc: "Three-stage quality system, in-house testing capabilities and space aluminium material science." });
  return (
    <>
      <PageHero
        kicker="Quality & R&D"
        title="Quality starts at the ingot."
        lead="Our own raw-material factory in Guizhou puts the first quality gate upstream of everyone else&apos;s — the closed loop is the quality system."
        img="/assets/images/site/lab-v3.webp"
        crumb="Quality & R&D"
      />
      <section className="fr-sec" data-component="quality-steps">
        <div className="fr-w">
          <SectionHead kicker="Quality system" title="Three gates from extrusion to export carton" />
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
      <section className="fr-sec fr-warm" data-component="quality-material">
        <div className="fr-w fr-split">
          <div>
            <SectionHead kicker="Material science" title="Space aluminium, engineered for wet rooms" />
            <p>
              Space aluminium is about one-third the weight of steel with strong load and thread integrity,
              naturally corrosion-tolerant, and finished by anodizing rather than plating alone — durable,
              anti-freezing, anti-scratching, no peeling, no fading. It is the material reason our products
              hold up in bathrooms from Moscow to Lagos.
            </p>
          </div>
          <div className="fr-photo">
            <img src="/assets/images/site/one-v3.webp" alt="Space aluminium detail" loading="lazy" />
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
            <SectionHead kicker="Research & development" title="200+ patents and a seat at the standards table" />
            <p>
              Our Shui Kou design studio works full-time on original products — we hold more than 200
              patents and participate in drafting national standards for the category. Integrated digital
              display showers, LED atmosphere control and deluxe button panels are examples of designs that
              started on our drawing board.
            </p>
            <p>
              Test reports and patent documentation travel with export orders whenever distributors need
              them for tenders and code approval.
            </p>
          </div>
          <div>
            <SectionHead kicker="Recognition" title="What backs the claims" />
            <div className="fr-certs" style={{ marginTop: 0 }}>
              {CERTS.map(c => <span key={c}>{c}</span>)}
            </div>
            <p style={{ marginTop: 20, color: 'var(--color-muted)' }}>
              Original design, patented structures and standards participation — listed in the catalogue
              and verifiable on request.
            </p>
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
