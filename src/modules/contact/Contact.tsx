import { Container } from '@components/Container';
import { MapPinIcon, PhoneIcon } from '@components/icons';
import { SectionHeading } from '@components/SectionHeading';
import { getProfile } from '@modules/profile/queries';
import { Badge } from '@ui/badge';
import { Button } from '@ui/button';
import { getLocale, getTranslations } from 'next-intl/server';

import { CopyEmailButton } from './CopyEmailButton';

export const Contact = async () => {
  const t = await getTranslations('contact');
  const locale = await getLocale();
  const profile = await getProfile(locale);

  return (
    <section id="contact" className="scroll-mt-20 py-20 sm:py-24">
      <Container className="flex flex-col items-center gap-8 text-center">
        <SectionHeading
          eyebrow={t('eyebrow')}
          title={t('title')}
          description={t('description')}
          className="mx-auto text-center"
        />

        <div className="flex flex-wrap items-center justify-center gap-3">
          <CopyEmailButton email={profile.email} />

          <Badge variant="outline">
            <PhoneIcon className="h-4 w-4" />
            {profile.phone}
          </Badge>

          <Badge variant="outline">
            <MapPinIcon className="h-4 w-4" />
            {profile.location}
          </Badge>
        </div>

        <Button asChild size="lg">
          <a href={`mailto:${profile.email}`}>{t('ctaPrimary')}</a>
        </Button>
      </Container>
    </section>
  );
};
