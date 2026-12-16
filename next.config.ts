import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: { qualities: [75, 85] },
  async redirects() {
    return [
      {
        source: '/:path*',
        // Amplify compares host values literally for prerendered routes.
        has: [{ type: 'host', value: 'www.cocinasmodernaspanama.com' }],
        destination: 'https://cocinasmodernaspanama.com/:path*',
        permanent: true,
      },
      { source: '/tv', destination: '/centros-de-tv', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
    ];
  },
};
export default nextConfig;
