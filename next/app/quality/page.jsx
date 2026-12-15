import Link from 'next/link';
import PageHero from '../../components/common/PageHero';
import SectionHead from '../../components/common/SectionHead';
import CtaBand from '../../components/common/CtaBand';
import { CERTS } from '../../data/site';
import { buildMetadata } from '../../lib/seo';

export const metadata = buildMetadata({
  title: 'Quality & R&D — The Closed Loop | ZHENGBA',
  description:
    'Ten checkpoints from certified raw aluminium to the container seal: Guizhou material floor, CNC machining, in-line inspection and unit-by-unit water testing.',
  path: '/quality',
});

const LOOP = [
  { n: '01', ch: 'Material', img: '01-raw-aluminium', t: 'Raw aluminium, certified at the source', d: 'The loop opens where our story does — on the raw-material floor in Guizhou. Space-aluminium stock is verified lot by lot for alloy, temper and gauge before a single profile is released downstream. Nothing unproven is allowed to become a product.' },
  { n: '02', ch: 'Form', img: '02-precision-cutting', t: 'Precision cutting to the tenth', d: 'Billet and extruded profile are cut to length on guarded CNC centres, tolerances held to fractions of a millimetre. Every bar keeps its heat number, so a finished part can always be traced back to the metal it started as.' },
  { n: '03', ch: 'Form', img: '03-cnc-machining', t: 'CNC machining — where a seal is born', d: 'Valve bodies, cartridges and brackets are turned, milled and drilled in a single fixturing pass. That early accuracy is what later becomes a drip-free joint; the machines run the first shift and we run the checks after it.' },
  { n: '04', ch: 'Finish', img: '04-polishing', t: 'Polishing worked into the metal', d: 'Staged buffing brings aluminium from machined matte to a mirror base before anodizing. The finish that survives freezing winters and desert heat is decided here — worked into the surface, not sprayed on top of it.' },
  { n: '05', ch: 'Finish', img: '05-parts-inspection', t: 'Parts inspection that exists to reject', d: 'Before assembly, every critical component is gauged against sealed samples — dimension, thread and surface. This gate is built to say no, and it does; a part that clears inspection is a part already accepted.' },
  { n: '06', ch: 'Build', img: '06-assembly-line', t: 'Assembly to a takt, checked as it moves', d: 'Cells assemble to a set rhythm, each station with an owner and a checklist. In-process patrol checks ride the line, so a defect is caught at the bench that made it — never at the end of a finished pallet.' },
  { n: '07', ch: 'Prove', img: '07-lab-chambers', t: 'The lab ages it before the field does', d: 'In-house chambers put our finishes through salt-spray, humidity, freeze and cartridge-endurance cycles ahead of any bathroom. Products are engineered to pass the lab first, so the market never gets to grade them.' },
  { n: '08', ch: 'Prove', img: '08-shower-testing', t: 'Every unit tested with water, one by one', d: 'Each shower column and set is leak- and function-tested at working pressure — individually, not by sample. Thermostatic response, divertors and button panels are proven with real water before they are boxed.' },
  { n: '09', ch: 'Ship', img: '09-packaging', t: 'Packed against the order, not the habit', d: 'Final units are boxed to the order BOM, barcodes re-scanned and cartons drop-rated for transit. The packing list a distributor receives is the same list the line produced — line to container, without drift.' },
  { n: '10', ch: 'Ship', img: '10-warehouse', t: 'Staged, mapped and traceable to the seal', d: 'Finished goods stage in a mapped FIFO warehouse, each pallet tied to its PO, batch and inspection record. Traceability runs from the ingot heat to the container seal — and straight back again if you ever need it.' },
];

const TESTS = [
  ['Anodizing & film integrity', 'Film thickness and adhesion verified on every batch — the base of the no-peeling, no-fading claim.'],
  ['Corrosion & humidity', 'Salt-spray and damp-heat exposure against each finish specification.'],
  ['Pressure & leak', 'Unit-level pressure and leak testing on the final line; zero-defect packing target.'],
  ['Cycle endurance', 'Cartridge and diverter endurance on new models and sampled production lots.'],
  ['Freeze & scratch', 'Anodized bodies tested for anti-freezing and anti-scratching in cold-climate markets.'],
  ['Packing & transit', 'Drop and vibration checks on retail boxes and carton configurations.'],
];

export default function QualityPage() {
  return (
    <>
      <PageHero
        kicker="Quality & R&D"
        title="Quality starts at the ingot."
        lead="Most brands start quality at incoming inspection. Ours starts earlier — at the metal we make ourselves. Follow the closed loop through ten checkpoints, from raw aluminium to a shrink-wrapped pallet."
        img="/assets/images/factory/03-cnc-machining.webp"
        crumb="Quality & R&D"
      />

      <section className="fr-sec fr-lead" data-component="quality-lead">
        <div className="fr-w fr-lead-in">
          <span className="fr-shead-en">The closed loop</span>
          <p className="fr-lead-quote">
            Nobody sees the inside of a ZHENGBA valve.
            <em> That is exactly why we build it as if the whole world were watching.</em>
          </p>
          <p className="fr-lead-sub">
            Two production bases, an in-house materials floor and a full test lab mean quality is not a department that inspects
            at the end — it is the shape of the whole line. Here is every gate a product passes through, in order.
          </p>
        </div>
      </section>

      <section className="fr-loop" data-component="quality-loop">
        <div className="fr-w">
          <SectionHead kicker="Ten checkpoints" title="From ingot to container — the whole loop" center />
          {LOOP.map((s, i) => (
            <div className={'fr-loop-row' + (i % 2 === 1 ? ' flip' : '')} key={s.n}>
              <div className="fr-loop-media">
                <img src={'/assets/images/factory/' + s.img + '.webp'} alt={s.t} loading="lazy" />
                <span className="fr-loop-ch">{s.ch}</span>
              </div>
              <div className="fr-loop-body">
                <span className="fr-loop-num">{s.n}</span>
                <h3>{s.t}</h3>
                <p>{s.d}</p>
                <span className="fr-loop-meter">{s.n} / 10</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="fr-sec fr-warm" data-component="quality-material">
        <div className="fr-w fr-split">
          <div>
            <SectionHead kicker="Material science" title="Space aluminium, engineered for wet rooms" />
            <p>
              What we build with matters as much as how. Space aluminium is roughly a third the weight of steel yet carries load
              and thread with margin, resists corrosion naturally, and takes anodized colour into the surface rather than on top
              of it.
            </p>
            <p>
              No peeling, no fading, no rust ring after the first winter — the material reason ZHENGBA products hold up in
              bathrooms from Moscow to Lagos.
            </p>
          </div>
          <div className="fr-photo fr-photo-cutout">
            <img
              src="/assets/images/site/shower-panels-three-finishes.webp"
              alt="Three ZHENGBA shower panels in matte black, brushed gold and gunmetal finishes"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      <section className="fr-sec" data-component="quality-tests">
        <div className="fr-w">
          <SectionHead kicker="Capabilities" title="What we test before you ever can" center />
          <div className="fr-tests">
            {TESTS.map(([b, s]) => (
              <div className="fr-test" key={b}>
                <b>{b}</b>
                <small>{s}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="fr-sec fr-warm" data-component="quality-rd">
        <div className="fr-w fr-split">
          <div>
            <SectionHead kicker="Research & development" title="200+ patents and a seat at the standards table" />
            <p>
              Our Shuikou design studio works full-time on original products — we hold more than 200 patents and take part in
              drafting national standards for the category. Integrated digital-display showers, LED atmosphere control and deluxe
              button panels all started on our drawing board.
            </p>
            <p>
              Test reports and patent documentation travel with export orders whenever distributors need them for tenders and code
              approval.
            </p>
          </div>
          <div>
            <SectionHead kicker="Recognition" title="What backs the claims" />
            <div className="fr-certs" style={{ marginTop: 0 }}>
              {CERTS.map((c) => (
                <span key={c}>{c}</span>
              ))}
            </div>
            <p style={{ marginTop: 20, color: 'var(--color-muted)' }}>
              Original design, patented structures and standards participation — listed in the catalogue and verifiable on
              request.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
