import { Button } from '@ui/button';
import { getTranslations } from 'next-intl/server';

import { MAIN_ID } from './constants';

export const SkipLink = async () => {
  const t = await getTranslations('nav');

  return (
    <Button
      asChild
      variant="outline"
      className="fixed top-2 left-4 z-50 not-focus:sr-only"
    >
      <a href={`#${MAIN_ID}`}>{t('skipToContent')}</a>
    </Button>
  );
};
