import type { NextConfig } from 'next';

// Only our own pictures are resized; no other website can use this service.
// The style is written inside the page, so the first view does not wait for a second file.
const nextConfig: NextConfig = { experimental: { inlineCss: true } };

export default nextConfig;
