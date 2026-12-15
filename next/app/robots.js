import { SITE_ORIGIN } from '../lib/seo';

// Required for metadata routes under `output: 'export'`.
export const dynamic = 'force-static';

export default function robots() {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: SITE_ORIGIN + '/sitemap.xml',
    host: SITE_ORIGIN,
  };
}
