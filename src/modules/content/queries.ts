import { cache } from 'react';
import { createSupabase } from '@lib/supabase';

import type { Locale } from '@i18n/routing';
import type {
  IEducation,
  IExperience,
  IProfile,
  ISkillCategory
} from './types';

/** How long an edit made in Supabase Studio takes to show up. */
const REVALIDATE_SECONDS = 300;

// PostgREST picks the language (`title->>en`) and renames to camelCase,
// so no mapping is needed here.
export const getProfile = cache(async (locale: Locale): Promise<IProfile> => {
  const { data, error } = await createSupabase(REVALIDATE_SECONDS)
    .from('profile')
    .select(
      `name:name->>${locale}, role:role->>${locale}, tagline:tagline->>${locale},
      aboutTitle:about_title->>${locale}, aboutBody:about_body->>${locale},
      aboutTags:about_tags->${locale}, roleIntro:role_intro->>${locale},
      metaTitle:meta_title->>${locale}, metaDescription:meta_description->>${locale},
      keywords, email, phone, location, linkedinUrl:linkedin_url, cvPath:cv_path,
      avatarPath:avatar_path, ogImagePath:og_image_path, iconPath:icon_path,
      educationBackgroundPath:education_background_path`
    )
    .single()
    .overrideTypes<IProfile, { merge: false }>();
  if (error) {
    throw new Error(`Load profile: ${error.message}`);
  }
  return data;
});

export const getExperiences = async (
  locale: Locale
): Promise<IExperience[]> => {
  const { data, error } = await createSupabase(REVALIDATE_SECONDS)
    .from('experiences')
    .select(
      `id, companyName:company_name, companyTagline:company_tagline->>${locale},
      startedAt:started_at, endedAt:ended_at, techTags:tech_tags, metrics, images,
      title:title->>${locale}, subtitle:subtitle->>${locale},
      problem:problem->>${locale}, solution:solution->${locale},
      result:result->>${locale}`
    )
    .order('sort_order')
    .overrideTypes<IExperience[], { merge: false }>();
  if (error) {
    throw new Error(`Load experiences: ${error.message}`);
  }
  return data;
};

export const getSkillCategories = async (
  locale: Locale
): Promise<ISkillCategory[]> => {
  const { data, error } = await createSupabase(REVALIDATE_SECONDS)
    .from('skill_categories')
    .select(
      `id, icon, skills, title:title->>${locale},
      description:description->>${locale}`
    )
    .order('sort_order')
    .overrideTypes<ISkillCategory[], { merge: false }>();
  if (error) {
    throw new Error(`Load skill categories: ${error.message}`);
  }
  return data;
};

export const getEducation = async (locale: Locale): Promise<IEducation[]> => {
  const { data, error } = await createSupabase(REVALIDATE_SECONDS)
    .from('education')
    .select(
      `id, institution, degree:degree->>${locale}, startYear:start_year,
      endYear:end_year, logoPath:logo_path`
    )
    .order('sort_order')
    .overrideTypes<IEducation[], { merge: false }>();
  if (error) {
    throw new Error(`Load education: ${error.message}`);
  }
  return data;
};
