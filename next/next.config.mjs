import { syncData } from './scripts/sync-data.mjs';

// Mirror catalogue JSON and product imagery from the parent repo before the
// build reads them. Running it here — rather than only in an npm lifecycle
// hook — means it also fires when a host calls `next build` directly, which is
// what Vercel's Next.js preset does by default.
syncData({ quiet: true });

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Fully static export: every route is rendered to HTML at build time.
  // No server runtime, no cold starts, and unknown slugs 404 properly
  // because only the slugs listed in generateStaticParams are emitted.
  output: 'export',
  trailingSlash: false,
  reactStrictMode: true,
  images: { unoptimized: true },
  eslint: { ignoreDuringBuilds: true },
};

export default nextConfig;
