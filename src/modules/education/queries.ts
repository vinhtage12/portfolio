import { cache } from 'react';
import { createContentClient } from '@lib/query';

import type { Locale } from '@i18n/routing';

export interface IEducation {
  id: string;
  institution: string;
  /** Localized name; `institution` when empty. */
  name: string | null;
  degree: string;
  startYear: number;
  endYear: number;
  note: string | null;
}

export const getEducation = cache(
  async (locale: Locale): Promise<IEducation[]> => {
    const { data, error } = await createContentClient()
      .from('education')
      .select<string, IEducation>(
        `id, institution, name:name->>${locale}, degree:degree->>${locale},
        startYear:start_year, endYear:end_year, note`
      )
      .order('sort_order');
    if (error) {
      throw new Error(`Load education: ${error.message}`);
    }
    return data;
  }
);
