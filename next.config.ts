import type { NextConfig } from 'next';

// Static App Router pages rely on inline hydration scripts. Block inline
// event handlers and restrict external scripts without disabling prerendering.
const analytics = /^G-[A-Z0-9]+$/.test(process.env.NEXT_PUBLIC_GA_ID ?? '');
const csp = [
  "default-src 'self'",
  "base-uri 'none'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "frame-src 'none'",
  "form-action 'self'",
  "script-src 'self' 'unsafe-inline'" + (analytics ? ' https://www.googletagmanager.com' : ''),
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self'",
  "img-src 'self' data: blob:" + (analytics ? ' https://*.google-analytics.com https://*.googletagmanager.com' : ''),
  "connect-src 'self'" + (analytics ? ' https://*.google-analytics.com https://*.analytics.google.com https://*.googletagmanager.com' : ''),
].join('; ');

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    qualities: [75, 85],
    maximumRedirects: 0,
    maximumResponseBody: 5_000_000,
    localPatterns: ['/*.png', '/*.jpeg', '/proyectos/**', '/muestras/**', '/acabados/**']
      .map(pathname => ({ pathname, search: '' })),
  },
  async redirects() {
    return [{ source: '/tv', destination: '/centros-de-tv', permanent: true }];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          ...(process.env.NODE_ENV === 'production'
            ? [{ key: 'Content-Security-Policy', value: csp }]
            : []),
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=()',
          },
        ],
      },
      {
        source: '/api/:path*',
        headers: [{ key: 'Cache-Control', value: 'no-store' }],
      },
    ];
  },
};
export default nextConfig;
