import { ContentIcon } from '@components/icons';
import { Panel } from '@components/Panel';
import { ProjectFeature } from '@components/ProjectFeature';
import { SectionHeading } from '@components/SectionHeading';
import { TechIcon } from '@components/Tech';
import { formatMonth } from '@lib/date';
import { SectionId } from '@modules/shell/constants';
import { Card } from '@ui/card';
import { IconTile } from '@ui/icon-tile';
import { Notch } from '@ui/notch';
import { Hammer, Sprout } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';

import { Beakspoke } from './Beakspoke';
import { ProjectId, ProjectStatus, getProject } from './queries';

import type { ISystemLayer } from './queries';

export const Fin4p = async () => {
  const t = await getTranslations('fin4p');
  const locale = await getLocale();
  const project = await getProject(locale, ProjectId.Fin4p);
  if (!project) {
    return null;
  }

  return (
    <Panel
      tone="sun"
      id={SectionId.Fin4p}
      className="pt-22 pb-6 sm:pb-18 md:pt-30"
    >
      {project.status === ProjectStatus.InDevelopment && (
        <Notch
          asChild
          corner="topLeft"
          className="flex items-center gap-3 pr-4 pb-3.5 font-semibold sm:pr-6"
        >
          <p>
            <IconTile tone="sun">
              <Hammer aria-hidden="true" />
            </IconTile>
            {t('inDevelopment')}
          </p>
        </Notch>
      )}
      <SectionHeading
        icon={<Sprout />}
        title={t('title', { name: project.title })}
        description={
          project.startedAt
            ? t('description', { since: formatMonth(project.startedAt) })
            : undefined
        }
      />
      <div className="[--notch-bg:var(--sun)]">
        <ProjectFeature
          story={project}
          imageNote={t('imageNote')}
          matClassName="bg-accent"
          hasTitle={false}
          tone="card"
        />
        <SystemDiagram layers={project.systemLayers} />
        <Beakspoke />
      </div>
    </Panel>
  );
};

interface ISystemDiagramProps {
  layers: ISystemLayer[];
}

/** How a request travels through the system, one column per layer. */
const SystemDiagram = async ({ layers }: ISystemDiagramProps) => {
  const t = await getTranslations('fin4p');
  const locale = await getLocale();

  return (
    <ol
      aria-label={t('system')}
      className="mt-18 mb-6 grid gap-9 lg:grid-cols-[1fr_1.1fr_2.2fr] lg:gap-12"
    >
      {layers.map(({ title, nodes }) => {
        return (
          <li
            key={title.en}
            className="group relative flex flex-col gap-3 not-first:before:absolute not-first:before:-top-7 not-first:before:left-8.5 not-first:before:h-5 not-first:before:border-foreground not-first:before:border-l-2 not-first:before:border-dashed lg:not-first:before:top-[calc(50%+1rem)] lg:not-first:before:-left-10 lg:not-first:before:h-0 lg:not-first:before:w-8 lg:not-first:before:border-t-2 lg:not-first:before:border-l-0"
          >
            <span className="font-bold">{title[locale]}</span>
            <ul className="grid flex-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 lg:group-last:grid-cols-2">
              {nodes.map(({ icon, name, tech }) => {
                return (
                  <Card
                    key={name.en}
                    asChild
                    className="flex items-center gap-3 p-4"
                  >
                    <li>
                      <IconTile>
                        <ContentIcon name={icon} />
                      </IconTile>
                      <span className="grid gap-0.5">
                        <strong className="leading-snug">{name[locale]}</strong>
                        <span className="flex items-center gap-1.5 text-muted-foreground text-sm">
                          <TechIcon icon={tech.icon} />
                          {tech.name}
                        </span>
                      </span>
                    </li>
                  </Card>
                );
              })}
            </ul>
          </li>
        );
      })}
    </ol>
  );
};
