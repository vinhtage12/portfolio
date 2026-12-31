import { fileUrl } from '@lib/files';
import { Button } from '@ui/button';
import { IconTile } from '@ui/icon-tile';
import { Sheet, SheetContent, SheetTrigger } from '@ui/sheet';
import {
  ArrowRight,
  BadgeCheck,
  FileSearch,
  Lightbulb,
  Target
} from 'lucide-react';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';

import { TechList } from './Tech';

import type { Localized } from '@i18n/routing';
import type { ReactNode } from 'react';
import type { ITechnology } from './Tech';

export interface IHighlight {
  icon: string;
  text: Localized;
}

/** What a product at work and a project of my own have in common. */
export interface IProjectStory {
  title: string;
  subtitle: string | null;
  summary: string | null;
  highlights: IHighlight[];
  techTags: ITechnology[];
  images: string[];
  problem: string | null;
  solution: string[] | null;
  result: string | null;
}

interface IDetailBlockProps {
  icon: ReactNode;
  title: string;
  children: ReactNode;
}

const DetailBlock = ({ icon, title, children }: IDetailBlockProps) => {
  return (
    <section>
      <h3 className="mb-2.5 flex items-center gap-3 font-semibold">
        <IconTile>{icon}</IconTile>
        {title}
      </h3>
      {children}
    </section>
  );
};

interface IProjectDetailProps {
  story: IProjectStory;
  imageNote: string;
}

/** The "View details" button and the sheet it opens. */
export const ProjectDetail = async ({
  story,
  imageNote
}: IProjectDetailProps) => {
  const t = await getTranslations('project');

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          aria-label={`${t('viewDetails')}: ${story.title}`}
        >
          {t('viewDetails')}
          <ArrowRight className="size-4" />
        </Button>
      </SheetTrigger>
      <SheetContent
        title={story.title}
        description={story.subtitle ?? undefined}
        closeLabel={t('close')}
        className="max-w-xl"
      >
        {story.images.map(path => {
          return (
            <figure key={path}>
              <Image
                src={fileUrl(path)}
                alt={t('screenshotAlt', { title: story.title })}
                width={1280}
                height={612}
                sizes="(min-width: 640px) 520px, 95vw"
                className="h-auto w-full rounded-lg border"
              />
              <figcaption className="mt-1.5 text-muted-foreground text-sm">
                {imageNote}
              </figcaption>
            </figure>
          );
        })}
        {story.problem && (
          <DetailBlock icon={<FileSearch />} title={t('problem')}>
            <p>{story.problem}</p>
          </DetailBlock>
        )}
        {story.solution && (
          <DetailBlock icon={<Lightbulb />} title={t('solution')}>
            <ul className="grid gap-3">
              {story.solution.map(step => {
                return (
                  <li key={step} className="flex gap-2.5">
                    <BadgeCheck
                      aria-hidden="true"
                      className="mt-0.5 size-5 shrink-0 text-primary"
                    />
                    {step}
                  </li>
                );
              })}
            </ul>
          </DetailBlock>
        )}
        {story.result && (
          <DetailBlock icon={<Target />} title={t('result')}>
            <p>{story.result}</p>
          </DetailBlock>
        )}
        <TechList technologies={story.techTags} />
      </SheetContent>
    </Sheet>
  );
};
