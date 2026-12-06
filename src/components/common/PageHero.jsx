import { Link } from 'react-router-dom';
import Breadcrumb from './Breadcrumb';

export default function PageHero({ kicker, title, lead, img, imgAlt, crumb, actions, overlay }) {
  return (
    <section className={'fr-phero has-img' + (overlay ? ' fr-phero-strong' : '')} data-component="page-hero">
      <img className="fr-phero-img" src={img} alt={imgAlt || ''} fetchpriority="high" />
      <div className="fr-w fr-phero-in">
        <span className="fr-shead-en">{kicker}</span>
        <h1>{title}</h1>
        {lead ? <p>{lead}</p> : null}
        {actions ? <div className="fr-phero-acts">{actions}</div> : null}
        <Breadcrumb items={[{ label: crumb }]} />
      </div>
    </section>
  );
}