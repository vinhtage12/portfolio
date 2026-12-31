import { cn } from '@lib/cn';
import { formatMonth, toDecimalYear } from '@lib/date';
import { getEducation } from '@modules/education/queries';
import { getExperiences } from '@modules/experience/queries';
import { getProfile } from '@modules/profile/queries';
import { ProjectId, getProject } from '@modules/projects/queries';
import { SectionId } from '@modules/shell/constants';
import { Button } from '@ui/button';
import { IconTile } from '@ui/icon-tile';
import { Notch } from '@ui/notch';
import { GraduationCap, Plus, Sprout, Truck } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';

import type { CSSProperties, ReactNode } from 'react';

// Only the years of study are known, so its bar runs from mid year to mid year.
const MID_YEAR = 0.5;
const ANIMATION_STEP_MS = 120;

interface ICareerStop {
  id: SectionId;
  icon: ReactNode;
  title: string;
  period: string;
  bar: string;
  start: number;
  end: number;
}

const toPercent = (part: number, total: number): string => {
  return `${((part / total) * 100).toFixed(2)}%`;
};

/** The career drawn like the dispatch board: one bar per stop, each a link to its section. */
export const CareerTimeline = async () => {
  const t = await getTranslations('career');
  const locale = await getLocale();
  const { isOpenToWork } = await getProfile(locale);
  const [education] = await getEducation(locale);
  const experiences = await getExperiences(locale);
  const fin4p = await getProject(locale, ProjectId.Fin4p);

  const now = new Date();
  const toEnd = (iso: string | null) => {
    return toDecimalYear(iso ? new Date(iso) : now);
  };
  const toPeriod = (startedAt: string, endedAt: string | null) => {
    return `${formatMonth(startedAt)} - ${endedAt ? formatMonth(endedAt) : t('now')}`;
  };

  const stops: ICareerStop[] = [];
  if (education) {
    stops.push({
      id: SectionId.Education,
      icon: <GraduationCap />,
      title: t('education'),
      period: `${education.startYear} - ${education.endYear}`,
      bar: education.degree,
      start: education.startYear + MID_YEAR,
      end: education.endYear + MID_YEAR
    });
  }
  // The products share one job, so the first row has its dates.
  const [job] = experiences;
  if (job) {
    stops.push({
      id: SectionId.Projects,
      icon: <Truck />,
      title: t('projects'),
      period: toPeriod(job.startedAt, job.endedAt),
      bar: t('projectsBar', { count: experiences.length }),
      start: toDecimalYear(new Date(job.startedAt)),
      end: toEnd(job.endedAt)
    });
  }
  if (fin4p?.startedAt) {
    stops.push({
      id: SectionId.Fin4p,
      icon: <Sprout />,
      title: fin4p.title,
      period: toPeriod(fin4p.startedAt, fin4p.endedAt),
      bar: t('fin4pBar'),
      start: toDecimalYear(new Date(fin4p.startedAt)),
      end: toEnd(fin4p.endedAt)
    });
  }

  const firstYear = Math.min(
    now.getUTCFullYear(),
    ...stops.map(stop => {
      return Math.floor(stop.start);
    })
  );
  // One more column than this year: the slot for the next job.
  const years = Array.from(
    { length: now.getUTCFullYear() - firstYear + 2 },
    (_, index) => {
      return firstYear + index;
    }
  );

  return (
    <nav
      aria-label={t('label')}
      className="career -mr-5 sm:-mr-8 md:[--label:11.25rem] lg:-mr-16 lg:[--label:14.75rem]"
      style={{ '--years': years.length } as CSSProperties}
    >
      <div
        aria-hidden="true"
        className="grid grid-cols-[repeat(var(--years),minmax(0,1fr))] pb-2 font-mono text-xs sm:text-sm md:ml-(--label)"
      >
        {years.map(year => {
          return <span key={year}>{year}</span>;
        })}
      </div>
      <ol>
        {stops.map(({ start, end, ...stop }, index) => {
          return (
            <CareerRow key={stop.id} {...stop}>
              <span className="career-track relative col-span-full h-5.5 md:col-span-1 md:-ml-3 md:h-auto md:self-stretch">
                <span
                  className={cn(
                    'career-bar absolute inset-y-0.5 flex items-center overflow-hidden rounded-md font-semibold text-xs md:inset-y-4 md:rounded-lg lg:text-sm',
                    stop.id === SectionId.Education
                      ? 'bg-stage-foreground/20'
                      : 'bg-bar text-bar-foreground'
                  )}
                  style={{
                    left: toPercent(start - firstYear, years.length),
                    width: `calc(${toPercent(end - start, years.length)} - 4px)`,
                    animationDelay: `${index * ANIMATION_STEP_MS}ms`
                  }}
                >
                  <span className="hidden truncate px-1 tracking-tight md:block lg:px-3 lg:tracking-normal">
                    {stop.bar}
                  </span>
                </span>
              </span>
            </CareerRow>
          );
        })}
        {isOpenToWork && (
          <CareerRow
            id={SectionId.Contact}
            icon={<Plus />}
            title={t('next')}
            period={t('nextPeriod')}
            isOpen
          >
            <span className="career-track col-span-full h-5.5 md:relative md:col-span-1 md:-ml-3 md:h-auto md:self-stretch">
              <Notch
                asChild
                corner="bottomRight"
                className="grid min-w-29 md:top-0 md:w-[calc(100%/var(--years)+1px)]"
              >
                <span>
                  <Button asChild className="group-hover:bg-accent-hover">
                    <span>{t('nextBar')}</span>
                  </Button>
                </span>
              </Notch>
            </span>
          </CareerRow>
        )}
      </ol>
    </nav>
  );
};

interface ICareerRowProps
  extends Pick<ICareerStop, 'id' | 'icon' | 'title' | 'period'> {
  isOpen?: boolean;
  children: ReactNode;
}

const CareerRow = ({
  id,
  icon,
  title,
  period,
  isOpen = false,
  children
}: ICareerRowProps) => {
  return (
    <li>
      <a
        href={`#${id}`}
        className="group relative grid grid-cols-[2.75rem_minmax(0,1fr)] items-center gap-x-3 border-stage-border border-t pb-3 -outline-offset-2 hover:bg-white/5 md:grid-cols-[2.75rem_calc(var(--label)-3.5rem)_minmax(0,1fr)] md:pb-0"
      >
        <IconTile
          tone={isOpen ? 'accent' : 'outline'}
          size="md"
          className="my-3"
        >
          {icon}
        </IconTile>
        <span className="grid leading-snug">
          <strong>{title}</strong>
          <span className="text-sm">{period}</span>
        </span>
        {children}
      </a>
    </li>
  );
};
