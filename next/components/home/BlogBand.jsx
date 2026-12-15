import Link from 'next/link';
import SectionHead from '../common/SectionHead';
import BlogCard from '../common/BlogCard';
import { POSTS } from '../../data/blog';

export default function BlogBand() {
  return (
    <section className="fr-sec fr-warm" data-component="blog-band">
      <div className="fr-w">
        <div className="fr-bl-band-head">
          <SectionHead
            kicker="Blog"
            title="Notes from the workshop"
            lead="Material choices, project specifications and straight answers about ordering — written by the people who build the range."
          />
          <Link className="fr-link" href="/blog">
            All articles <span aria-hidden="true">→</span>
          </Link>
        </div>
        <div className="fr-bl-grid">
          {POSTS.slice(0, 3).map((p) => (
            <BlogCard key={p.slug} post={p} />
          ))}
        </div>
      </div>
    </section>
  );
}
