import { useMemo } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import Breadcrumb from '../components/common/Breadcrumb';
import BlogImage from '../components/common/BlogImage';
import BlogCard from '../components/common/BlogCard';
import CtaBand from '../components/common/CtaBand';
import { InquiryLink } from '../components/common/Inquiry';
import { useSeo, useJsonLd, siteOrigin } from '../lib/seo';
import {
  POSTS, categoryBySlug, postBySlug, relatedPosts,
} from '../data/blog';

function Block({ b, n }) {
  switch (b.t) {
    case 'p': return <p>{b.v}</p>;
    case 'h2': return <h2 id={b.id}><span className="fr-bl-h2-n">{String(n).padStart(2, '0')}</span>{b.v}</h2>;
    case 'h3': return <h3>{b.v}</h3>;
    case 'ul': return <ul>{b.v.map((x, i) => <li key={i}>{x}</li>)}</ul>;
    case 'ol': return <ol>{b.v.map((x, i) => <li key={i}>{x}</li>)}</ol>;
    case 'quote': return <blockquote>{b.v}</blockquote>;
    case 'note': return <div className="fr-bl-note"><b>Note</b><p>{b.v}</p></div>;
    case 'table': return (
      <div className="fr-bl-table">
        <table>
          <thead><tr>{b.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
          <tbody>{b.rows.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
    );
    case 'links': return (
      <div className="fr-bl-links">
        <span className="fr-shead-en">Continue reading</span>
        {b.v.map((l) => <Link key={l.to} to={l.to}>{l.label} <span aria-hidden="true">→</span></Link>)}
      </div>
    );
    default: return null;
  }
}

export default function BlogPostPage() {
  const { slug } = useParams();
  const post = postBySlug(slug);

  // Hooks must run unconditionally, including on the redirect path.
  useSeo({
    title: post ? post.title + ' | ZHENGBA Blog' : 'Blog | ZHENGBA Sanitary Ware',
    desc: post ? post.excerpt : 'Technical selection guides, company notes and ordering FAQs from ZHENGBA.',
    path: '/blog/' + slug,
    image: post && post.image ? siteOrigin() + post.image : undefined,
  });

  // BlogPosting structured data, so the article can surface with a date,
  // author and publisher instead of as an anonymous page.
  const ldArticle = useMemo(() => {
    if (!post) return null;
    const origin = siteOrigin();
    const record = {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: post.excerpt,
      datePublished: post.date,
      dateModified: post.date,
      author: { '@type': 'Organization', name: post.author || 'ZHENGBA' },
      publisher: {
        '@type': 'Organization',
        name: 'Wenzhou Zhengba Sanitary Ware Co., Ltd.',
        logo: { '@type': 'ImageObject', url: origin + '/favicon.svg' },
      },
      mainEntityOfPage: { '@type': 'WebPage', '@id': origin + '/blog/' + post.slug },
      url: origin + '/blog/' + post.slug,
    };
    if (post.image) record.image = [origin + post.image];
    if (post.tags && post.tags.length) record.keywords = post.tags.join(', ');
    return record;
  }, [post]);
  useJsonLd('blog-post', ldArticle);

  if (!post) return <Navigate to="/blog" replace />;

  const cat = categoryBySlug(post.cat);
  const index = POSTS.findIndex((p) => p.slug === post.slug);
  const prev = index > 0 ? POSTS[index - 1] : null;
  const next = index < POSTS.length - 1 ? POSTS[index + 1] : null;
  const toc = post.blocks.filter((b) => b.t === 'h2');

  let h2No = 0;
  const body = post.blocks.map((b, i) => {
    if (b.t === 'h2') h2No += 1;
    return <Block key={i} b={b} n={h2No} />;
  });

  const ld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BlogPosting',
        '@id': siteOrigin() + '/blog/' + post.slug + '#article',
        headline: post.title,
        description: post.excerpt,
        datePublished: post.date,
        dateModified: post.date,
        inLanguage: 'en',
        articleSection: cat ? cat.label : 'Blog',
        keywords: post.tags.join(', '),
        author: { '@type': 'Organization', name: post.author },
        publisher: {
          '@type': 'Organization',
          name: 'ZHENGBA Sanitary Ware',
          logo: { '@type': 'ImageObject', url: siteOrigin() + '/favicon.svg' },
        },
        mainEntityOfPage: siteOrigin() + '/blog/' + post.slug,
        ...(post.image ? { image: [siteOrigin() + post.image] } : {}),
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Blog', item: siteOrigin() + '/blog' },
          ...(cat ? [{ '@type': 'ListItem', position: 2, name: cat.label, item: siteOrigin() + '/blog/category/' + cat.slug }] : []),
          { '@type': 'ListItem', position: cat ? 3 : 2, name: post.title, item: siteOrigin() + '/blog/' + post.slug },
        ],
      },
    ],
  };

  return (
    <>
      <article className="fr-bl-post" data-component="blog-post">
        <div className="fr-w">
          <div className="fr-bl-crumb">
            <Breadcrumb
              dark={false}
              items={[
                { to: '/blog', label: 'Blog' },
                ...(cat ? [{ to: '/blog/category/' + cat.slug, label: cat.label }] : []),
                { label: post.title },
              ]}
            />
          </div>

          <header className="fr-bl-head">
            <Link className="fr-bl-chip" to={'/blog/category/' + post.cat}>{cat ? cat.label : 'Blog'}</Link>
            <h1>{post.title}</h1>
            <p className="fr-bl-lede">{post.excerpt}</p>
            <div className="fr-bl-meta">
              <span>{post.displayDate}</span><i aria-hidden="true" />
              <span>{post.readTime}</span><i aria-hidden="true" />
              <span>{post.author}</span>
            </div>
          </header>

          <BlogImage post={post} className="fr-bl-hero-media" />

          <div className="fr-bl-body">
            <div className="fr-bl-prose">{body}</div>
            <aside className="fr-bl-aside" aria-label="Article navigation">
              <div className="fr-bl-toc">
                <span className="fr-shead-en">On this page</span>
                <nav>
                  {toc.map((h, i) => <a key={h.id} href={'#' + h.id}><span>{String(i + 1).padStart(2, '0')}</span>{h.v}</a>)}
                </nav>
              </div>
              <div className="fr-bl-help">
                <h4>Need the specification?</h4>
                <p>Tell us your market and the models you are shortlisting. We will send the details and a quotation.</p>
                <InquiryLink className="fr-btn fr-btn-p" to={'/contact?ref=' + encodeURIComponent('Blog: ' + post.title)}>
                  Ask our export desk <span aria-hidden="true">→</span>
                </InquiryLink>
              </div>
            </aside>
          </div>

          <footer className="fr-bl-foot">
            <div className="fr-bl-tags">
              {post.tags.map((t) => <span key={t}>{t}</span>)}
            </div>
            <div className="fr-bl-pager">
              {prev ? <Link to={'/blog/' + prev.slug}><small>← Previous article</small><b>{prev.title}</b></Link> : <span />}
              {next ? <Link to={'/blog/' + next.slug}><small>Next article →</small><b>{next.title}</b></Link> : <span />}
            </div>
          </footer>
        </div>
      </article>

      <section className="fr-sec fr-warm" data-component="blog-related">
        <div className="fr-w">
          <div className="fr-bl-related-h">
            <h2>Keep reading</h2>
            <Link className="fr-link" to="/blog">All articles <span aria-hidden="true">→</span></Link>
          </div>
          <div className="fr-bl-grid">
            {relatedPosts(post, 3).map((p) => <BlogCard key={p.slug} post={p} />)}
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <CtaBand />
    </>
  );
}
