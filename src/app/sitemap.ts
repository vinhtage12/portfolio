import { routing } from '@i18n/routing';
import { requireEnv } from '@lib/env';

import type { MetadataRoute } from 'next';

export const dynamic = 'force-dynamic';

const sitemap = (): MetadataRoute.Sitemap => {
  const siteUrl = requireEnv('SITE_URL');
  const languages = Object.fromEntries(
    routing.locales.map(locale => {
      return [locale, `${siteUrl}/${locale}`];
    })
  );

  return routing.locales.map(locale => {
    return {
      url: `${siteUrl}/${locale}`,
      changeFrequency: 'monthly',
      priority: locale === routing.defaultLocale ? 1 : 0.9,
      alternates: { languages }
    };
  });
};

export default sitemap;
