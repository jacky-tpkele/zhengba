import CasesClient from '../../components/cases/CasesClient';
import { SEO, FAQ, REFERENCES } from '../../data/projects';
import { buildMetadata, abs } from '../../lib/seo';

export const metadata = buildMetadata({
  title: SEO.title,
  description: SEO.desc,
  path: '/cases',
  image: SEO.image,
});

export default function CasesPage() {
  const ldBreadcrumb = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: abs('/') },
      { '@type': 'ListItem', position: 2, name: 'Projects', item: abs('/cases') },
    ],
  };
  const ldFaq = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
  const ldProducts = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'ZHENGBA catalogue products referenced for bathroom projects',
    itemListElement: REFERENCES.filter((r) => r.slug).map((r, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: r.model + ' ' + r.product,
      url: abs('/products/' + r.slug),
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ldBreadcrumb) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ldFaq) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ldProducts) }} />
      <CasesClient />
    </>
  );
}
