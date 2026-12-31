import { Container } from '@components/Container';
import { ProjectDetail } from '@components/ProjectDetail';
import { ProjectFeature, ProjectSummary } from '@components/ProjectFeature';
import { SectionHeading } from '@components/SectionHeading';
import { formatMonth } from '@lib/date';
import { SectionId } from '@modules/shell/constants';
import { Card } from '@ui/card';
import { Truck } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';

import { DispatchDemo } from './DispatchDemo';
import { getExperiences } from './queries';

export const Experience = async () => {
  const t = await getTranslations('experience');
  const locale = await getLocale();
  const experiences = await getExperiences(locale);
  // The dispatch product comes first, next to a small working version of it.
  const [flagship, ...others] = experiences;
  if (!flagship) {
    return null;
  }

  return (
    <section id={SectionId.Projects} className="py-16 md:py-20 lg:py-26">
      <Container>
        <SectionHeading
          icon={<Truck />}
          title={t('title', { count: experiences.length })}
          description={t('description', {
            since: formatMonth(flagship.startedAt)
          })}
        />
        <Card
          asChild
          className="grid gap-2 border p-2.5 shadow-sm lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]"
        >
          <article>
            <DispatchDemo />
            <div className="p-4 sm:p-6.5">
              <ProjectSummary story={flagship}>
                <div>
                  <ProjectDetail story={flagship} imageNote={t('imageNote')} />
                </div>
              </ProjectSummary>
            </div>
          </article>
        </Card>
        <div className="mt-18 grid gap-18">
          {others.map((experience, index) => {
            const isFlipped = index % 2 === 1;
            return (
              <ProjectFeature
                key={experience.id}
                story={experience}
                imageNote={t('imageNote')}
                isFlipped={isFlipped}
                matClassName={isFlipped ? 'bg-muted dark:bg-card' : 'bg-mint'}
              />
            );
          })}
        </div>
      </Container>
    </section>
  );
};
