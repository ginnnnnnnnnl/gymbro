import type { NextConfig } from 'next';

//section 12.1 A02 -> send this header with every response
const securityHeaders = [
  //A04 -> always http, for 2 years
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
  // dont guess file type (stop some xss tricks)
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  //no other site can show gymbro inside frame
  { key: 'X-Frame-Options', value: 'DENY' },
  //dont leak full URLs to other sites
  { key: 'Referer-Policy', value: 'strict-origin-when-cross-origin' },
  //camera only for this app -> food photo | no mics no location
  { key: 'Permissions-Policy', value: 'camera=(self), microphone=(), geolocation=()' },
  //other tabs cant reach to ours
  { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
];

const nextConfig: NextConfig = {
  cacheComponents: true,      //next.js dafault from create-next-app
  partialPrefetching: true,   //default from next -> keep it
  poweredByHeader: false,   //A02 dont announce 'Next.js' to attackers
  turbopack: {            // use tailwind setup from create-next-app
    rules: {
      '*.css': {
        loaders: ['@tailwindcss/turbopack'],
        as: '*.css',
      },
    },
  },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];     // this '/:path*' = every url in the app
  },
};

export default nextConfig;
