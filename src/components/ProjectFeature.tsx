import { ContentIcon } from '@components/icons';
import { cn } from '@lib/cn';
import { fileUrl } from '@lib/files';
import { IconTile } from '@ui/icon-tile';
import { Notch } from '@ui/notch';
import Image from 'next/image';
import { getLocale, getTranslations } from 'next-intl/server';

import { ProjectDetail } from './ProjectDetail';
import { TechList } from './Tech';

import type { ReactNode } from 'react';
import type { IProjectStory } from './ProjectDetail';

interface IProjectSummaryProps {
  story: IProjectStory;
  /** Off when a heading above already names the project. */
  hasTitle?: boolean;
  /** 'card' on a colored panel. */
  tone?: 'card';
  children?: ReactNode;
}

export const ProjectSummary = async ({
  story,
  hasTitle = true,
  tone,
  children
}: IProjectSummaryProps) => {
  const locale = await getLocale();

  return (
    <div className="flex flex-col gap-4.5">
      {hasTitle && (
        <h3 className="font-bold text-xl tracking-tight">{story.title}</h3>
      )}
      <p className={cn(!tone && 'text-muted-foreground')}>
        {story.summary ?? story.subtitle}
      </p>
      <ul className="grid gap-3">
        {story.highlights.map(({ icon, text }) => {
          return (
            <li key={text.en} className="flex items-center gap-3 font-medium">
              <IconTile tone={tone ?? 'mint'}>
                <ContentIcon name={icon} />
              </IconTile>
              {text[locale]}
            </li>
          );
        })}
      </ul>
      <TechList technologies={story.techTags} tone={tone ?? 'muted'} />
      {children}
    </div>
  );
};

interface IProjectFeatureProps
  extends Pick<IProjectSummaryProps, 'hasTitle' | 'tone'> {
  story: IProjectStory;
  /** Caption of the screenshot in the detail sheet. */
  imageNote: string;
  isFlipped?: boolean;
  /** Color of the mat behind the screenshot. */
  matClassName: string;
}

/** Screenshot with its detail button in the cut corner, next to the summary. */
export const ProjectFeature = async ({
  story,
  imageNote,
  isFlipped = false,
  matClassName,
  ...summary
}: IProjectFeatureProps) => {
  const t = await getTranslations('project');
  const [image] = story.images;

  return (
    <article
      className={cn(
        'grid items-center gap-7 lg:gap-14',
        isFlipped
          ? 'lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]'
          : 'lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]'
      )}
    >
      <div
        className={cn(
          'relative min-h-55 self-stretch overflow-clip rounded-[1.75rem] sm:min-h-95',
          isFlipped && 'lg:order-2',
          matClassName
        )}
      >
        {image && (
          <div
            className={cn(
              'absolute top-6 bottom-0 overflow-hidden shadow-raised sm:top-11',
              isFlipped
                ? 'right-6 left-0 rounded-tr-xl sm:right-11'
                : 'right-0 left-6 rounded-tl-xl sm:left-11'
            )}
          >
            <Image
              src={fileUrl(image)}
              alt={t('screenshotAlt', { title: story.title })}
              fill
              sizes="(min-width: 1024px) 640px, 95vw"
              className={cn(
                'object-cover',
                isFlipped ? 'object-center' : 'object-top-left'
              )}
            />
          </div>
        )}
        <Notch corner={isFlipped ? 'bottomLeft' : 'bottomRight'}>
          <ProjectDetail story={story} imageNote={imageNote} />
        </Notch>
      </div>
      <ProjectSummary story={story} {...summary} />
    </article>
  );
};
