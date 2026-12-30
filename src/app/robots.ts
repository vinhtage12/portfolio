import { requireEnv } from '@lib/env';

import type { MetadataRoute } from 'next';

export const dynamic = 'force-dynamic';

const robots = (): MetadataRoute.Robots => {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${requireEnv('SITE_URL')}/sitemap.xml`
  };
};

export default robots;
