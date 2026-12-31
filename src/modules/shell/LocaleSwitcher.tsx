'use client';

import { usePathname, useRouter } from '@i18n/navigation';
import { routing } from '@i18n/routing';
import { Button } from '@ui/button';
import { Globe } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';

export const LocaleSwitcher = () => {
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const t = useTranslations('nav');

  const nextLocale = routing.locales.find(candidate => {
    return candidate !== locale;
  });
  if (!nextLocale) {
    return null;
  }

  return (
    <Button
      variant="ghost"
      className="px-2.5"
      aria-label={`${nextLocale.toUpperCase()}, ${t('switchLanguage')}`}
      onClick={() => {
        router.replace(pathname, { locale: nextLocale });
      }}
    >
      <Globe className="size-4" />
      {nextLocale.toUpperCase()}
    </Button>
  );
};
