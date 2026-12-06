import PageHero from '../components/common/PageHero';
import SectionHead from '../components/common/SectionHead';
import CtaBand from '../components/common/CtaBand';
import { Link } from 'react-router-dom';

const IMG = '/assets/images/site/';

const SEGMENTS = [
  [IMG + '05-shower-rooms.webp', 'Hospitality', 'Hotels and serviced apartments: faucets, showers and accessories specified room by room, finished to one design language across the property.'],
  [IMG + '03-ceramic-sanitary-ware.webp', 'Residential', 'Apartment and villa programs: durable hardware with the finish options buyers actually choose — chrome, black, gold tones.'],
  [IMG + '04-faucets-and-accessories.webp', 'Retail brand stores', 'Turnkey ZHENGBA brand zones and mono stores: layout, display islands, signage and assortment — built to the brand standard.'],
  [IMG + '06-shower-systems.webp', 'Public & institutional', 'Projects with high cycle counts: sensor faucets, heavy-duty valves and vandal-resistant fittings for washrooms under constant use.'],
];

const CASES = [
  [IMG + '02-shower-accessories.webp', 'Residential program', 'Case study — Middle East apartment handover', 'Full wet-zone hardware package across multiple tower phases. Market, scope and product mix published with the case write-up.'],
  [IMG + '01-showroom-overview.webp', 'Brand store', 'Case study — Southeast Asia brand zone', 'First mono store of a new national operator: 120 m², full three-layer assortment, opened with local launch support.'],
  [IMG + '05-shower-rooms.webp', 'Hospitality', 'Case study — Central Africa hotel group', 'Contract faucets and showers for a graded hotel group, supplied with certification dossier for code approval.'],
];

import { useSeo } from '../lib/seo';
export default function CasesPage() {
  useSeo({ title: "Projects — Hospitality, Residential & Retail | ZHENGBA", desc: "Where ZHENGBA works: hotel programs, apartment projects, brand stores and institutional washrooms." });
  return (
    <>
      <PageHero
        kicker="Projects"
        title="Where ZHENGBA works."
        lead="From a single hotel tower to a national distributor's first store — the same factory, the same quality file, one point of contact."
        img={IMG + '01-showroom-overview.webp'}
        crumb="Projects"
      />
      <section className="fr-sec" data-component="projects-segments">
        <div className="fr-w">
          <SectionHead kicker="Segments" title="Four ways clients build with us" center />
          <div className="fr-seg">
            {SEGMENTS.map(([img, h, p]) => (
              <div className="fr-case" key={h}>
                <img src={img} alt={`${h} — ZHENGBA products in the Wenzhou showroom`} loading="lazy" />
                <div className="fr-case-t">
                  <h3 style={{ fontSize: 18 }}>{h}</h3>
                  <p>{p}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="fr-sec fr-warm" data-component="projects-cases">
        <div className="fr-w">
          <SectionHead kicker="Selected projects" title="Case studies" lead="Full write-ups — market, scope, product mix and lead times — are published here as each case is cleared for release." center />
          <div className="fr-caseg">
            {CASES.map(([img, tag, title, p]) => (
              <div className="fr-case" key={title}>
                <img src={img} alt={`${title} — ZHENGBA installation`} loading="lazy" />
                <div className="fr-case-t">
                  <small>{tag} · coming soon</small>
                  <h3>{title}</h3>
                  <p>{p}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="fr-sec" data-component="projects-onecontainer">
        <div className="fr-w fr-split">
          <div>
            <SectionHead kicker="Build with us" title="Send the drawing, get the package" />
            <p>
              Project inquiries move fastest when they start as a room schedule or a BoQ. Our project desk
              returns a matched specification — model, finish, certification and packing per unit — with
              lead times for the full building package, not item by item.
            </p>
            <Link className="fr-link" to="/contact">Start a project inquiry →</Link>
          </div>
          <div className="fr-photo">
            <img src={IMG + '03-ceramic-sanitary-ware.webp'} alt="Ceramic sanitary ware and mirror gallery at the Wenzhou showroom" loading="lazy" />
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
