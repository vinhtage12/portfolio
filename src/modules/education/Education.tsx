import { Container } from '@components/Container';
import { Reveal } from '@components/Reveal';
import { SectionHeading } from '@components/SectionHeading';
import { fileUrl } from '@lib/files';
import { getProfile } from '@modules/profile/queries';
import { Card, CardDescription, CardTitle } from '@ui/card';
import Image from 'next/image';
import { getLocale, getTranslations } from 'next-intl/server';

import { getEducation } from './queries';

export const Education = async () => {
  const t = await getTranslations('education');
  const locale = await getLocale();
  const entries = await getEducation(locale);
  const { educationBackgroundPath: backgroundPath } = await getProfile(locale);

  return (
    <section
      id="education"
      className="relative isolate scroll-mt-20 overflow-hidden bg-muted/40 py-20 sm:py-24"
    >
      {backgroundPath && (
        <Image
          src={fileUrl(backgroundPath)}
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="-z-10 object-cover opacity-10 dark:opacity-[0.4]"
        />
      )}
      <div className="-z-10 absolute inset-0 bg-linear-to-b from-background/40 via-background/80 to-background" />

      <Container>
        <SectionHeading eyebrow={t('eyebrow')} title={t('title')} />

        <div className="mt-10 flex flex-col gap-4">
          {entries.map(entry => {
            return (
              <Reveal key={entry.id}>
                <Card className="flex flex-row items-center gap-5 bg-card/90 backdrop-blur-sm">
                  {entry.logoPath && (
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-white ring-1 ring-border sm:h-16 sm:w-16">
                      <Image
                        src={fileUrl(entry.logoPath)}
                        alt={entry.institution}
                        fill
                        sizes="64px"
                        className="object-contain p-2"
                      />
                    </div>
                  )}

                  <div>
                    <CardTitle>{entry.institution}</CardTitle>
                    <CardDescription className="mt-1">
                      {entry.degree} | {entry.startYear} - {entry.endYear}
                    </CardDescription>
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
