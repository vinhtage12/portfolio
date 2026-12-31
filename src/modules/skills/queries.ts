import { cache } from 'react';
import { createContentClient } from '@lib/query';

import type { ITechnology } from '@components/TechBadge';
import type { Locale, Localized } from '@i18n/routing';

export enum CategoryIcon {
  Code = 'code',
  Database = 'database',
  Palette = 'palette',
  Server = 'server',
  Wrench = 'wrench'
}

export interface ISkill extends ITechnology {
  level: number;
  context: Localized;
}

export interface ISkillCategory {
  id: string;
  icon: CategoryIcon;
  title: string;
  description: string;
  skills: ISkill[];
}

export const getSkillCategories = cache(
  async (locale: Locale): Promise<ISkillCategory[]> => {
    const { data, error } = await createContentClient()
      .from('skill_categories')
      .select<string, ISkillCategory>(
        `id, icon, skills, title:title->>${locale},
        description:description->>${locale}`
      )
      .order('sort_order');
    if (error) {
      throw new Error(`Load skill categories: ${error.message}`);
    }
    return data;
  }
);
