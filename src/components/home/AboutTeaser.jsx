import { Link } from 'react-router-dom';
import SectionHead from '../common/SectionHead';

export default function AboutTeaser({ image }) {
  return (
    <section className="fr-sec" data-component="about-teaser">
      <div className="fr-w fr-about">
        <div className="fr-about-pic">
          <img src={image || '/assets/images/placeholder.svg'} alt="ZHENGBA manufacturing" loading="lazy" />
        </div>
        <div className="fr-about-txt">
          <SectionHead kicker="About ZHENGBA" title="A bathroom hardware factory with 22 years of foreign trade experience" />
          <p>
            ZHENGBA is a comprehensive sanitary hardware manufacturer integrating product R&amp;D,
            industrial design, mold making, precision production, quality control, global trade and
            brand operation — a one-stop sanitary ware solution supplier founded in 2004.
          </p>
          <p>
            The range covers 36 categories and thousands of SKUs, sold in 175 countries and regions,
            with local brand operators in more than 50 of them.
          </p>
          <Link className="fr-link" to="/about">About ZHENGBA →</Link>
        </div>
      </div>
    </section>
  );
}
