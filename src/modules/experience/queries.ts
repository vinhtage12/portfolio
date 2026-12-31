import { cache } from 'react';
import { createContentClient } from '@lib/query';

import type { ITechnology } from '@components/TechBadge';
import type { Locale, Localized } from '@i18n/routing';

export enum MetricIcon {
  Users = 'users',
  Database = 'database',
  ListChecks = 'list-checks',
  Clock = 'clock',
  Workflow = 'workflow',
  Layers = 'layers'
}

export interface IMetric {
  icon: MetricIcon;
  value: string;
  label: Localized;
}

export interface IExperience {
  id: string;
  companyName: string;
  companyTagline: string;
  startedAt: string;
  endedAt: string | null;
  techTags: ITechnology[];
  metrics: IMetric[];
  images: string[];
  title: string;
  subtitle: string;
  problem: string;
  solution: string[];
  result: string;
}

export const getExperiences = cache(
  async (locale: Locale): Promise<IExperience[]> => {
    const { data, error } = await createContentClient()
      .from('experiences')
      .select<string, IExperience>(
        `id, companyName:company_name, companyTagline:company_tagline->>${locale},
        startedAt:started_at, endedAt:ended_at, techTags:tech_tags, metrics, images,
        title:title->>${locale}, subtitle:subtitle->>${locale},
        problem:problem->>${locale}, solution:solution->${locale},
        result:result->>${locale}`
      )
      .order('sort_order');
    if (error) {
      throw new Error(`Load experiences: ${error.message}`);
    }
    return data;
  }
);
