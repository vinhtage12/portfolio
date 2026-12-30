import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en', 'vi'],
  defaultLocale: 'en'
});

export type Locale = (typeof routing.locales)[number];

declare module 'next-intl' {
  interface AppConfig {
    Locale: Locale;
  }
}
