import { Link } from 'react-router-dom';
import SectionHead from '../common/SectionHead';

export default function NewsBand() {
  return (
    <section className="fr-sec fr-warm" data-component="news-band">
      <div className="fr-w">
        <SectionHead kicker="News" title="Press &amp; News" center />
        <div className="fr-news">
          <Link className="fr-press" to="/news">
            <small>Newsroom</small>
            <h3>The ZHENGBA newsroom is being set up. Company updates and media coverage will be published here.</h3>
          </Link>
          <div className="fr-news-l">
            <Link to="/news">
              <div>
                <small>Coming soon</small>
                <h4>News &amp; updates from the ZHENGBA brand team</h4>
              </div>
            </Link>
            <Link className="fr-link fr-news-more" to="/news">All News →</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
