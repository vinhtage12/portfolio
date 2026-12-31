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

  return (
    <Button
      variant="outline"
      size="chip"
      aria-label={`${locale.toUpperCase()}, ${t('switchLanguage')}`}
      onClick={() => {
        if (nextLocale) {
          router.replace(pathname, { locale: nextLocale });
        }
      }}
    >
      <Globe className="h-4 w-4" />
      {locale.toUpperCase()}
    </Button>
  );
};
