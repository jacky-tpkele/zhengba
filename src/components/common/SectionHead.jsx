/**
 * Section heading: kicker + h2 + optional lead.
 */
export default function SectionHead({ kicker, title, lead, center, light }) {
  return (
    <div className={'fr-shead' + (center ? ' c' : '') + (light ? ' light' : '')} data-component="section-head">
      {kicker ? <span className="fr-shead-en">{kicker}</span> : null}
      <h2>{title}</h2>
      {lead ? <p>{lead}</p> : null}
    </div>
  );
}
