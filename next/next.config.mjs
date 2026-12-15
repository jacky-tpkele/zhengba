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
