import { cache } from 'react';
import { createContentClient } from '@lib/query';

import type { IProjectStory } from '@components/ProjectDetail';
import type { Locale } from '@i18n/routing';

export interface IExperience extends IProjectStory {
  id: string;
  companyName: string;
  startedAt: string;
  endedAt: string | null;
}

export const getExperiences = cache(
  async (locale: Locale): Promise<IExperience[]> => {
    const { data, error } = await createContentClient()
      .from('experiences')
      .select<string, IExperience>(
        `id, companyName:company_name, startedAt:started_at, endedAt:ended_at,
        techTags:tech_tags, highlights, images, title:title->>${locale},
        subtitle:subtitle->>${locale}, summary:summary->>${locale},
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
