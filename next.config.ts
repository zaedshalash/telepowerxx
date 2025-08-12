import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  /* config options here */
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
    unoptimized: true, // For Netlify compatibility
  },
  // Netlify specific settings
  serverExternalPackages: ['@genkit-ai/core', 'genkit'],
  // Ensure proper routing
  trailingSlash: false,
  skipTrailingSlashRedirect: true,
};

export default nextConfig;
