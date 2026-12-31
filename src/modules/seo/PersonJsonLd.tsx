import { requireEnv } from '@lib/env';
import { fileUrl } from '@lib/files';
import { getEducation } from '@modules/education/queries';
import { getExperiences } from '@modules/experience/queries';
import { getProfile } from '@modules/profile/queries';
import { getSkillCategories } from '@modules/skills/queries';
import { getLocale } from 'next-intl/server';

export const PersonJsonLd = async () => {
  const locale = await getLocale();
  const siteUrl = requireEnv('SITE_URL');
  // Rendered after the sections, so these reuse their cached calls.
  const profile = await getProfile(locale);
  const experiences = await getExperiences(locale);
  const education = await getEducation(locale);
  const categories = await getSkillCategories(locale);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    url: `${siteUrl}/${locale}`,
    image: `${siteUrl}${fileUrl(profile.avatarPath)}`,
    email: `mailto:${profile.email}`,
    telephone: profile.phone,
    address: profile.location,
    sameAs: [profile.linkedinUrl, profile.githubUrl].filter(Boolean),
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
