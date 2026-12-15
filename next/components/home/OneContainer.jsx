import Link from 'next/link';
import SectionHead from '../common/SectionHead';

const POINTS = ['One set of documents', 'One point of contact', 'One set of certification files'];

export default function OneContainer({ image }) {
  return (
    <section className="fr-sec fr-one" data-component="one-container">
      <div className="fr-w fr-one-in">
        <div className="fr-one-txt">
          <SectionHead kicker="One Container" title="One container. One complete bathroom." />
          <p>
            From the piping inside the walls to the fixtures you can see, a store needs only one supplier — from bare shell to
            running water.
          </p>
          <ul>
            {POINTS.map((p) => (
              <li key={p}>
                <i aria-hidden="true" />
                {p}
              </li>
            ))}
          </ul>
          <Link className="fr-link" href="/products">
            View Products →
          </Link>
        </div>
        <div className="fr-one-pic">
          <img src={image || '/assets/images/placeholder.svg'} alt="Complete bathroom solution in one container" loading="lazy" />
        </div>
      </div>
    </section>
  );
}
