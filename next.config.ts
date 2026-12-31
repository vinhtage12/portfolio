import createNextIntlPlugin from 'next-intl/plugin';

import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  reactCompiler: true,
  experimental: {
    // The JD form: a 5 MB file, the text fields and the multipart overhead.
    serverActions: { bodySizeLimit: '5.25mb' }
  },
  images: {
    // Images come from /files (same origin), so no remote patterns are needed.
    minimumCacheTTL: 86_400
  }
};

const withNextIntl = createNextIntlPlugin();

export default withNextIntl(nextConfig);
