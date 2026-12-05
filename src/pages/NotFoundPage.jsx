import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="fr-ph" style={{ paddingTop: 180 }}>
      <div className="fr-w">
        <div className="fr-ph-card">
          <h2>404 — Page not found</h2>
          <p>The page you requested does not exist on this site.</p>
          <Link className="fr-btn fr-btn-p" to="/">Back to Home</Link>
        </div>
      </div>
    </section>
  );
}
