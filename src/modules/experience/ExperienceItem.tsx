import { Reveal } from '@components/Reveal';
import { TechBadge } from '@components/TechBadge';
import { storageUrl } from '@lib/supabase';
import { Card } from '@ui/card';
import Image from 'next/image';
import { getLocale, getTranslations } from 'next-intl/server';

import { MetricStat } from './MetricStat';

import type { IExperience } from '@modules/content';

interface IExperienceItemProps {
  experience: IExperience;
  index: number;
}

const MONTH_LENGTH = 'yyyy-MM'.length;

export const ExperienceItem = async ({
  experience,
  index
}: IExperienceItemProps) => {
  const t = await getTranslations('experience');
  const locale = await getLocale();

  return (
    <Reveal delay={index * 0.1}>
      <Card className="overflow-hidden p-0 sm:p-0">
        <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="flex flex-col gap-3 border-border border-b bg-muted/40 p-6 sm:p-8 lg:border-r lg:border-b-0">
            {experience.images.map((path, i) => {
              return (
                <div
                  key={path}
                  className="relative aspect-video overflow-hidden rounded-2xl border border-border"
                >
                  <Image
                    src={storageUrl(path)}
                    alt={t('screenshotAlt', {
                      title: experience.title,
                      index: i + 1
                    })}
                    fill
                    sizes="(min-width: 1024px) 40vw, 90vw"
                    className="object-cover"
                  />
                </div>
              );
            })}
          </div>

          <div className="flex flex-col gap-6 p-6 sm:p-8">
            <div className="flex flex-col gap-1">
              <p className="text-sm font-medium text-primary">
                {experience.companyName} - {experience.companyTagline}
              </p>
              <h3 className="text-lg font-semibold text-foreground">
                {experience.title}
              </h3>
              <p className="text-sm text-muted-foreground">
                {experience.subtitle}
              </p>
              <p className="text-xs text-muted-foreground">
                {experience.startedAt.slice(0, MONTH_LENGTH)} -{' '}
                {experience.endedAt?.slice(0, MONTH_LENGTH) ?? t('present')}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {experience.metrics.map(metric => {
                return (
                  <MetricStat
                    key={metric.label.en}
                    icon={metric.icon}
                    value={metric.value}
                    label={metric.label[locale]}
                  />
                );
              })}
            </div>

            <div className="flex flex-col gap-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {t('problemLabel')}
              </p>
              <p className="text-sm leading-6 text-foreground">
                {experience.problem}
              </p>
            </div>

            <div className="flex flex-col gap-1.5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {t('solutionLabel')}
              </p>
              <ul className="flex flex-col gap-2.5">
                {experience.solution.map(step => {
                  return (
                    <li
                      key={step}
                      className="relative pl-4 text-sm leading-6 text-foreground before:absolute before:top-2.5 before:left-0 before:h-1.5 before:w-1.5 before:rounded-full before:bg-primary"
                    >
                      {step}
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="flex flex-col gap-1.5 rounded-xl border-primary border-l-4 bg-muted/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">
                {t('resultLabel')}
              </p>
              <p className="text-sm leading-6 text-foreground">
                {experience.result}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {experience.techTags.map(tag => {
                return (
                  <TechBadge key={tag.name} name={tag.name} icon={tag.icon} />
                );
              })}
            </div>
          </div>
        </div>
      </Card>
    </Reveal>
  );
};
