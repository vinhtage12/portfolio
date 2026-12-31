import { Container } from '@components/Container';
import { SectionHeading } from '@components/SectionHeading';
import { getProfile } from '@modules/profile/queries';
import { getLocale, getTranslations } from 'next-intl/server';

import { ExperienceItem } from './ExperienceItem';
import { getExperiences } from './queries';

export const Experience = async () => {
  const t = await getTranslations('experience');
  const locale = await getLocale();
  const experiences = await getExperiences(locale);
  const { roleIntro } = await getProfile(locale);

  return (
    <section
      id="experience"
      className="scroll-mt-20 bg-muted/40 py-20 sm:py-24"
    >
      <Container>
        <SectionHeading
          eyebrow={t('eyebrow')}
          title={t('title')}
          description={t('description')}
        />

        <p className="mt-6 max-w-3xl text-sm leading-6 text-muted-foreground">
          {roleIntro}
        </p>

        <div className="mt-10 flex flex-col gap-6">
          {experiences.map((experience, index) => {
            return (
              <ExperienceItem
                key={experience.id}
                experience={experience}
                index={index}
              />
            );
          })}
        </div>
      </Container>
    </section>
  );
};
