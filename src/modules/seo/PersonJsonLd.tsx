import { storageUrl } from '@lib/supabase';

import type {
  IEducation,
  IExperience,
  IProfile,
  ISkillCategory
} from '@modules/content';

interface IPersonJsonLdProps {
  url: string;
  profile: IProfile;
  experiences: IExperience[];
  education: IEducation[];
  categories: ISkillCategory[];
}

export const PersonJsonLd = ({
  url,
  profile,
  experiences,
  education,
  categories
}: IPersonJsonLdProps) => {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    url,
    image: storageUrl(profile.avatarPath),
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    address: profile.location,
    sameAs: [profile.linkedinUrl],
    alumniOf: education.map(entry => {
      return { '@type': 'CollegeOrUniversity', name: entry.institution };
    }),
    worksFor: experiences[0] && {
      '@type': 'Organization',
      name: experiences[0].companyName
    },
    knowsAbout: categories.flatMap(category => {
      return category.skills.map(skill => {
        return skill.name;
      });
    })
  };

  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON.stringify output with "<" escaped, so content cannot close the tag
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c')
      }}
    />
  );
};
