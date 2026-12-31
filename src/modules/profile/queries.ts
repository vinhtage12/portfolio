import { cache } from 'react';
import { createContentClient } from '@lib/query';

import type { Locale } from '@i18n/routing';

export interface IProfile {
  name: string;
  role: string;
  tagline: string;
  aboutTitle: string;
  aboutBody: string;
  aboutTags: string[];
  roleIntro: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  email: string;
  phone: string;
  location: string;
  linkedinUrl: string;
  cvPath: string | null;
  avatarPath: string;
  ogImagePath: string;
  iconPath: string;
  educationBackgroundPath: string | null;
}

// PostgREST picks the language (`title->>en`) and renames to camelCase,
// so no mapping is needed here. `cache` makes every component that asks
// during one request share a single call.
export const getProfile = cache(async (locale: Locale): Promise<IProfile> => {
  const { data, error } = await createContentClient()
    .from('profile')
    .select<string, IProfile>(
      `name:name->>${locale}, role:role->>${locale}, tagline:tagline->>${locale},
      aboutTitle:about_title->>${locale}, aboutBody:about_body->>${locale},
      aboutTags:about_tags->${locale}, roleIntro:role_intro->>${locale},
      metaTitle:meta_title->>${locale}, metaDescription:meta_description->>${locale},
      keywords, email, phone, location, linkedinUrl:linkedin_url, cvPath:cv_path,
      avatarPath:avatar_path, ogImagePath:og_image_path, iconPath:icon_path,
      educationBackgroundPath:education_background_path`
    )
    .single();
  if (error) {
    throw new Error(`Load profile: ${error.message}`);
  }
  return data;
});
