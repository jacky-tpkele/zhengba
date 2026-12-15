import { notFound } from 'next/navigation';
import BlogListing from '../../../../components/blog/BlogListing';
import CtaBand from '../../../../components/common/CtaBand';
import { BLOG_CATEGORIES, postsByCategory } from '../../../../data/blog';
import { buildMetadata, SITE_ORIGIN } from '../../../../lib/seo';

const HERO_IMG = '/assets/images/site/blog-hero-gunmetal-shower.webp';

export function generateStaticParams() {
  return BLOG_CATEGORIES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const cat = BLOG_CATEGORIES.find((c) => c.slug === slug);
  if (!cat) return buildMetadata({ title: 'Blog | ZHENGBA Sanitary Ware', noindex: true });
  return buildMetadata({
    title: cat.title + ' | ZHENGBA Blog',
    description: cat.desc,
    path: '/blog/category/' + cat.slug,
    image: HERO_IMG,
  });
}

export default async function BlogCategoryPage({ params }) {
  const { slug } = await params;
  const cat = BLOG_CATEGORIES.find((c) => c.slug === slug);
  if (!cat) notFound();

  const list = postsByCategory(cat.slug);
  const ld = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: cat.title + ' — ZHENGBA Blog',
    itemListElement: list.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: p.title,
      url: SITE_ORIGIN + '/blog/' + p.slug,
    })),
  };

  return (
    <>
      <BlogListing cat={cat} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <CtaBand
        title="Have a question we have not answered?"
        text="Send us the model, the market and the quantity — our export desk replies within 2 business days."
      />
    </>
  );
}
