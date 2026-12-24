import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // The style is written inside the page, so the first view does not wait for a second file.
  experimental: { inlineCss: true },
  // The page is the same for everyone (only ?lang= changes it), so Vercel keeps a copy close to
  // the visitor instead of building it in America each time. Every new release clears the copies.
  headers: async () => [
    { source: '/', headers: [{ key: 'Vercel-CDN-Cache-Control', value: 'max-age=86400' }] },
  ],
};

export default nextConfig;
