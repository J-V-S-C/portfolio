import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Keep dev artifacts separate so a production build cannot replace files
  // that an active development server is reading.
  distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next',
  images: {
    domains: ['cdn-icons-png.freepik.com', 'cdn-icons-png.flaticon.com'],
  },
  /* config options here */
};

export default nextConfig;
