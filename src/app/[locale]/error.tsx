'use client';

import { Container } from '@components/Container';
import { Button } from '@ui/button';
import { useTranslations } from 'next-intl';

interface ILocaleErrorProps {
  retry: () => void;
}

// A failed section keeps the header, the theme and the language.
const LocaleError = ({ retry }: ILocaleErrorProps) => {
  const t = useTranslations('error');

  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-3xl font-semibold text-foreground">{t('title')}</h1>
      <p className="max-w-md text-muted-foreground">{t('description')}</p>
      <Button onClick={retry}>{t('retry')}</Button>
    </Container>
  );
};

export default LocaleError;
