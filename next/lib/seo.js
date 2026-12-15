export const SITE_ORIGIN = 'https://www.zheng-ba.com';
export const SITE_NAME = 'ZHENGBA Sanitary Ware';
export const COMPANY = 'Wenzhou Zhengba Sanitary Ware Co., Ltd.';
export const DEFAULT_OG_IMAGE = SITE_ORIGIN + '/assets/images/site/hero-home-v3.webp';

/** Absolute URL for a site-relative path. */
export function abs(path) {
  if (!path) return SITE_ORIGIN;
  if (/^https?:\/\//.test(path)) return path;
  return SITE_ORIGIN + (path.startsWith('/') ? path : '/' + path);
}

/**
 * Build a Next.js Metadata object from the same shape the old useSeo() hook
 * took, so page copy does not have to change.
 */
export function buildMetadata({ title, description, path, image, type = 'website', noindex = false }) {
  const url = abs(path || '/');
  const ogImage = image ? abs(image) : DEFAULT_OG_IMAGE;
  // OpenGraph only accepts a fixed set of types; product pages describe
  // themselves through Product JSON-LD instead.
  const ogType = type === 'product' ? 'website' : type;
  return {
    title,
    description,
    alternates: { canonical: url },
    robots: noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      siteName: SITE_NAME,
      title,
      description,
      url,
      type: ogType,
      images: [{ url: ogImage }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage],
    },
  };
}

/** Serialise a JSON-LD graph for a <script type="application/ld+json"> tag. */
export function jsonLdScript(data) {
  return { __html: JSON.stringify(data) };
}

export const ORGANIZATION_LD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: COMPANY,
  alternateName: SITE_NAME,
  foundingDate: '2012',
  telephone: '+86 133 2598 9777',
  url: SITE_ORIGIN,
  logo: SITE_ORIGIN + '/favicon.svg',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'No. 515 Binhai 15th Road, Xinghai Street, Longwan District',
    addressLocality: 'Wenzhou',
    addressRegion: 'Zhejiang',
    addressCountry: 'CN',
  },
  description:
    'High-end space aluminium sanitary ware manufacturer: faucets, showers, valves and bathroom hardware since 2012.',
};
