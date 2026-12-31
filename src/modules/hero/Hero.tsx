import { Container } from '@components/Container';
import { ArrowRightIcon } from '@components/icons';
import { fileUrl } from '@lib/files';
import { getProfile } from '@modules/profile/queries';
import { Button } from '@ui/button';
import { getLocale, getTranslations } from 'next-intl/server';

import { Avatar } from './Avatar';

export const Hero = async () => {
  const t = await getTranslations('hero');
  const locale = await getLocale();
  const profile = await getProfile(locale);

  return (
    <section className="relative overflow-hidden pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-br from-muted via-background to-background"
      />

      <Container className="grid items-center gap-12 py-20 sm:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:py-32">
        <div className="flex flex-col items-start gap-6">
          <p className="text-base font-medium text-primary">{t('greeting')}</p>
          <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            {profile.name}
          </h1>
          <p className="text-lg font-medium text-muted-foreground sm:text-xl">
            {profile.role}
          </p>
          <p className="max-w-xl text-base leading-7 text-muted-foreground">
            {profile.tagline}
          </p>

          <div className="mt-2 flex flex-col gap-3 sm:flex-row">
            {profile.cvPath && (
              <Button asChild size="lg">
                <a href={fileUrl(profile.cvPath)} download>
                  {t('ctaPrimary')}
                </a>
              </Button>
            )}
            <Button asChild variant="outline" size="lg">
              <a href="#contact">
                {t('ctaSecondary')}
                <ArrowRightIcon className="h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>

        <Avatar
          src={fileUrl(profile.avatarPath)}
          alt={t('avatarAlt')}
          className="mx-auto w-full max-w-sm lg:max-w-none"
        />
      </Container>
    </section>
  );
};
