import { Container } from '@components/Container';
import { SectionHeading } from '@components/SectionHeading';
import { getTranslations } from 'next-intl/server';

import { ExperienceItem } from './ExperienceItem';

import type { IExperience } from '@modules/content';

interface IExperienceProps {
  intro: string;
  experiences: IExperience[];
}

export const Experience = async ({ intro, experiences }: IExperienceProps) => {
  const t = await getTranslations('experience');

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
          {intro}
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
