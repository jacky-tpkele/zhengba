import Link from 'next/link';
import PageHero from '../common/PageHero';
import SectionHead from '../common/SectionHead';
import BlogCard from '../common/BlogCard';
import { BLOG_CATEGORIES, POSTS, postsByCategory } from '../../data/blog';

const HERO_IMG = '/assets/images/site/blog-hero-gunmetal-shower.webp';

export default function BlogListing({ cat }) {
  const list = cat ? postsByCategory(cat.slug) : POSTS;
  const featured = cat ? null : list[0];
  const rest = cat ? list : list.slice(1);

  return (
    <>
      <PageHero
        kicker={cat ? cat.label : 'Blog'}
        title={cat ? cat.title : 'Notes from the workshop.'}
        lead={
          cat
            ? cat.lead
            : 'Material choices, project specifications and straight answers about ordering — written by the people who build the range, not a press desk.'
        }
        img={HERO_IMG}
        imgAlt="Gunmetal grey thermostatic shower mixer against a warm concrete wall in a minimalist bathroom"
        overlay
        crumb={cat ? 'Blog / ' + cat.label : 'Blog'}
      />

      <section className="fr-sec fr-bl-sec" data-component="blog-listing">
        <div className="fr-w">
          <nav className="fr-bl-cats" aria-label="Blog categories">
            <Link className={cat ? '' : 'on'} href="/blog">
              All articles
            </Link>
            {BLOG_CATEGORIES.map((c) => (
              <Link key={c.slug} className={cat && cat.slug === c.slug ? 'on' : ''} href={'/blog/category/' + c.slug}>
                {c.label}
              </Link>
            ))}
            <span className="fr-bl-cats-count">
              {list.length} {list.length === 1 ? 'article' : 'articles'}
            </span>
          </nav>

          {cat ? (
            <>
              <SectionHead kicker={cat.label} title={'Articles in ' + cat.title} lead={cat.desc} />
              <div className="fr-bl-grid">
                {rest.map((p) => (
                  <BlogCard key={p.slug} post={p} />
                ))}
              </div>
            </>
          ) : (
            <>
              <BlogCard post={featured} featured />
              <SectionHead kicker="Latest" title="More from the blog" />
              <div className="fr-bl-grid">
                {rest.map((p) => (
                  <BlogCard key={p.slug} post={p} />
                ))}
              </div>
            </>
          )}

          <div className="fr-bl-topics">
            <SectionHead kicker="Browse by topic" title="Find the right kind of answer" center />
            <div className="fr-bl-topics-grid">
              {BLOG_CATEGORIES.map((c) => (
                <Link className="fr-bl-topic" key={c.slug} href={'/blog/category/' + c.slug}>
                  <small>{postsByCategory(c.slug).length} article</small>
                  <h4>{c.label}</h4>
                  <p>{c.desc}</p>
                  <span>
                    View category <span aria-hidden="true">→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
