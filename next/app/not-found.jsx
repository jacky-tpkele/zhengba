import Link from 'next/link';
import { buildMetadata } from '../lib/seo';

export const metadata = buildMetadata({
  title: 'Page Not Found | ZHENGBA',
  description: 'The page you requested does not exist on this site.',
  path: '/404',
  noindex: true,
});

export default function NotFound() {
  return (
    <section className="fr-ph" style={{ paddingTop: 180 }}>
      <div className="fr-w">
        <div className="fr-ph-card">
          <h2>404 — Page not found</h2>
          <p>The page you requested does not exist on this site.</p>
          <Link className="fr-btn fr-btn-p" href="/">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
