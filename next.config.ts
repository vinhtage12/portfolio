import createNextIntlPlugin from 'next-intl/plugin';

import type { NextConfig } from 'next';

// No script-src: the theme script and Next's inline scripts would need a nonce on every request.
const CONTENT_SECURITY_POLICY =
  "base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'";

const SECURITY_HEADERS = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()'
  },
  // No includeSubDomains: other subdomains of the domain are not this app's to decide.
  { key: 'Strict-Transport-Security', value: 'max-age=31536000' }
];

const nextConfig: NextConfig = {
  headers: () => {
    return Promise.resolve([
      { source: '/:path*', headers: SECURITY_HEADERS },
      // /files sets a stricter policy of its own.
      {
        source: '/((?!files/).*)',
        headers: [
          { key: 'Content-Security-Policy', value: CONTENT_SECURITY_POLICY }
        ]
      }
    ]);
  },
  output: 'standalone',
  poweredByHeader: false,
  reactCompiler: true,
  experimental: {
    // The JD form: a 5 MB file, the text fields and the multipart overhead.
    serverActions: { bodySizeLimit: '5.25mb' }
  },
  images: {
    // Images come from /files (same origin), so no remote patterns are needed,
    // and the optimizer serves nothing else.
    localPatterns: [{ pathname: '/files/**' }],
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 86_400
  }
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
