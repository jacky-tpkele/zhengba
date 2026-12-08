import { Link, useParams } from 'react-router-dom';
import PageHero from '../components/common/PageHero';
import SectionHead from '../components/common/SectionHead';
import BlogCard from '../components/common/BlogCard';
import CtaBand from '../components/common/CtaBand';
import { useSeo, siteOrigin } from '../lib/seo';
import { BLOG_CATEGORIES, POSTS, categoryBySlug, postsByCategory } from '../data/blog';

const HERO_IMG = '/assets/images/site/blog-hero-gunmetal-shower.webp';

export default function BlogPage() {
  const { slug } = useParams();
  const cat = slug ? categoryBySlug(slug) : null;
  const list = cat ? postsByCategory(cat.slug) : POSTS;
  const featured = cat ? null : list[0];
  const rest = cat ? list : list.slice(1);

  useSeo({
    title: cat ? cat.title + ' | ZHENGBA Blog' : 'Blog | ZHENGBA Sanitary Ware',
    desc: cat ? cat.desc : 'Technical selection guides, company notes, ordering FAQs and application scenarios from the ZHENGBA team.',
    path: cat ? '/blog/category/' + cat.slug : '/blog',
    image: siteOrigin() + HERO_IMG,
  });

  const ld = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: cat ? cat.title + ' — ZHENGBA Blog' : 'ZHENGBA Blog',
    itemListElement: list.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.title,
      url: siteOrigin() + '/blog/' + p.slug,
    })),
  };

  return (
    <>
      <PageHero
        kicker={cat ? cat.label : 'Blog'}
        title={cat ? cat.title : 'Notes from the workshop.'}
        lead={cat ? cat.lead : 'Material choices, project specifications and straight answers about ordering — written by the people who build the range, not a press desk.'}
        img={HERO_IMG}
        imgAlt="Gunmetal grey thermostatic shower mixer against a warm concrete wall in a minimalist bathroom"
        overlay
        crumb={cat ? 'Blog / ' + cat.label : 'Blog'}
      />

      <section className="fr-sec fr-bl-sec" data-component="blog-listing">
        <div className="fr-w">
          <nav className="fr-bl-cats" aria-label="Blog categories">
            <Link className={cat ? '' : 'on'} to="/blog">All articles</Link>
            {BLOG_CATEGORIES.map((c) => (
              <Link key={c.slug} className={cat && cat.slug === c.slug ? 'on' : ''} to={'/blog/category/' + c.slug}>
                {c.label}
              </Link>
            ))}
            <span className="fr-bl-cats-count">{list.length} {list.length === 1 ? 'article' : 'articles'}</span>
          </nav>

          {cat ? (
            <>
              <SectionHead kicker={cat.label} title={'Articles in ' + cat.title} lead={cat.desc} />
              <div className="fr-bl-grid">
                {rest.map((p) => <BlogCard key={p.slug} post={p} />)}
              </div>
            </>
          ) : (
            <>
              <BlogCard post={featured} featured />
              <SectionHead kicker="Latest" title="More from the blog" />
              <div className="fr-bl-grid">
                {rest.map((p) => <BlogCard key={p.slug} post={p} />)}
              </div>
            </>
          )}

          <div className="fr-bl-topics">
            <SectionHead kicker="Browse by topic" title="Find the right kind of answer" center />
            <div className="fr-bl-topics-grid">
              {BLOG_CATEGORIES.map((c) => (
                <Link className="fr-bl-topic" key={c.slug} to={'/blog/category/' + c.slug}>
                  <small>{postsByCategory(c.slug).length} article</small>
                  <h4>{c.label}</h4>
                  <p>{c.desc}</p>
                  <span>View category <span aria-hidden="true">→</span></span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <CtaBand
        title="Have a question we have not answered?"
        text="Send us the model, the market and the quantity — our export desk replies within 2 business days."
      />
    </>
  );
}
