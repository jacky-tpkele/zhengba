import BlogListing from '../../components/blog/BlogListing';
import CtaBand from '../../components/common/CtaBand';
import { POSTS } from '../../data/blog';
import { buildMetadata, SITE_ORIGIN } from '../../lib/seo';

const HERO_IMG = '/assets/images/site/blog-hero-gunmetal-shower.webp';

export const metadata = buildMetadata({
  title: 'Blog | ZHENGBA Sanitary Ware',
  description:
    'Technical selection guides, company notes, ordering FAQs and application scenarios from the ZHENGBA team.',
  path: '/blog',
  image: HERO_IMG,
});

const ld = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'ZHENGBA Blog',
  itemListElement: POSTS.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: p.title,
    url: SITE_ORIGIN + '/blog/' + p.slug,
  })),
};

export default function BlogPage() {
  return (
    <>
      <BlogListing cat={null} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <CtaBand
        title="Have a question we have not answered?"
        text="Send us the model, the market and the quantity — our export desk replies within 2 business days."
      />
    </>
  );
}
