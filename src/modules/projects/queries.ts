import { cache } from 'react';
import { createContentClient } from '@lib/query';

import type { IProjectStory } from '@components/ProjectDetail';
import type { ITechnology } from '@components/Tech';
import type { Locale, Localized } from '@i18n/routing';

/** Rows of `projects` that have their own place on the page. */
export enum ProjectId {
  Fin4p = 'fin4p',
  Beakspoke = 'beakspoke'
}

export enum ProjectStatus {
  InDevelopment = 'in_development',
  Launched = 'launched'
}

export interface ISystemNode {
  icon: string;
  name: Localized;
  tech: ITechnology;
}

export interface ISystemLayer {
  title: Localized;
  nodes: ISystemNode[];
}

export interface IProject extends IProjectStory {
  id: string;
  status: ProjectStatus;
  startedAt: string | null;
  endedAt: string | null;
  logoPath: string | null;
  systemLayers: ISystemLayer[];
}

const getProjects = cache(async (locale: Locale): Promise<IProject[]> => {
  const { data, error } = await createContentClient()
    .from('projects')
    .select<string, IProject>(
      `id, status, title:name, startedAt:started_at, endedAt:ended_at,
      logoPath:logo_path, systemLayers:system_layers, techTags:tech_tags,
      highlights, images, subtitle:subtitle->>${locale},
      summary:summary->>${locale}, problem:problem->>${locale},
      solution:solution->${locale}, result:result->>${locale}`
    )
    .order('sort_order');
  if (error) {
    throw new Error(`Load projects: ${error.message}`);
  }
  return data;
});

export const getProject = async (
  locale: Locale,
  id: ProjectId
): Promise<IProject | undefined> => {
  const projects = await getProjects(locale);
  return projects.find(project => {
    return project.id === id;
  });
};
