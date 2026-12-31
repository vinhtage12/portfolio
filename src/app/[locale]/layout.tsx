import '@app/globals.css';

import { Suspense } from 'react';
import { type Locale, routing } from '@i18n/routing';
import { requireEnv } from '@lib/env';
import { fileUrl } from '@lib/files';
import { getProfile } from '@modules/profile/queries';
import { MAIN_ID, THEME_STORAGE_KEY } from '@modules/shell/constants';
import { Footer } from '@modules/shell/Footer';
import { Header, HeaderSkeleton } from '@modules/shell/Header';
import { SkipLink } from '@modules/shell/SkipLink';
import { Be_Vietnam_Pro, JetBrains_Mono } from 'next/font/google';
import { notFound } from 'next/navigation';
import { connection } from 'next/server';
import { NextIntlClientProvider, hasLocale } from 'next-intl';

import type { Metadata } from 'next';

const OG_LOCALE: Record<Locale, string> = { en: 'en_US', vi: 'vi_VN' };

const beVietnamPro = Be_Vietnam_Pro({
  variable: '--font-be-vietnam-pro',
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800']
});

const jetBrainsMono = JetBrains_Mono({
  variable: '--font-jetbrains-mono',
  subsets: ['latin']
});

// Runs before paint so the page never flashes the wrong theme.
const NO_FLASH_THEME_SCRIPT = `
(function () {
  try {
    var stored = window.localStorage.getItem("${THEME_STORAGE_KEY}");
    var theme = stored === "light" || stored === "dark"
      ? stored
      : window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    document.documentElement.classList.toggle("dark", theme === "dark");
  } catch (e) {}
})();
`;

export const generateStaticParams = () => {
  return routing.locales.map(locale => {
    return { locale };
  });
};

export const generateMetadata = async ({
  params
}: LayoutProps<'/[locale]'>): Promise<Metadata> => {
  // Content and env are read per request, never at build time.
  await connection();
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const profile = await getProfile(locale);
  const siteUrl = requireEnv('SITE_URL');
  const languages = Object.fromEntries(
    routing.locales.map(l => {
      return [l, `${siteUrl}/${l}`];
    })
  );
  const ogImage = fileUrl(profile.ogImagePath);
  const icon = fileUrl(profile.iconPath);
  const title = profile.metaTitle;
  const description = profile.metaDescription;

  return {
    metadataBase: new URL(siteUrl),
    title,
    description,
    keywords: profile.keywords,
    authors: [{ name: profile.name, url: profile.linkedinUrl }],
    creator: profile.name,
    alternates: { canonical: `${siteUrl}/${locale}`, languages },
    openGraph: {
      type: 'profile',
      title,
      description,
      url: `${siteUrl}/${locale}`,
      siteName: profile.name,
      locale: OG_LOCALE[locale],
      images: [{ url: ogImage, width: 1200, height: 630, alt: profile.name }]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage]
    },
    robots: { index: true, follow: true },
    icons: { icon, shortcut: icon, apple: icon }
  };
};

const LocaleLayout = async ({ children, params }: LayoutProps<'/[locale]'>) => {
  await connection();
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  return (
    <html
      lang={locale}
      className={`${beVietnamPro.variable} ${jetBrainsMono.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        {/* biome-ignore lint/security/noDangerouslySetInnerHtml: static inline script, no user input */}
        <script dangerouslySetInnerHTML={{ __html: NO_FLASH_THEME_SCRIPT }} />
      </head>
      <body
        className="flex min-h-screen flex-col antialiased"
        suppressHydrationWarning
      >
        <NextIntlClientProvider>
          <SkipLink />
          <Suspense fallback={<HeaderSkeleton />}>
            <Header />
          </Suspense>
          <main id={MAIN_ID} className="flex-1">
            {children}
          </main>
          <Suspense>
            <Footer />
          </Suspense>
        </NextIntlClientProvider>
      </body>
    </html>
  );
};

export default LocaleLayout;
