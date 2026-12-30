import { Reveal } from '@components/Reveal';
import { routing } from '@i18n/routing';
import { requireEnv } from '@lib/env';
import { About } from '@modules/about';
import { Contact } from '@modules/contact';
import {
  getEducation,
  getExperiences,
  getProfile,
  getSkillCategories
} from '@modules/content';
import { Education } from '@modules/education';
import { Experience } from '@modules/experience';
import { Hero } from '@modules/hero';
import { PersonJsonLd } from '@modules/seo';
import { Skills } from '@modules/skills';
import { notFound } from 'next/navigation';
import { hasLocale } from 'next-intl';

const HomePage = async ({ params }: PageProps<'/[locale]'>) => {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }
  const [profile, experiences, categories, education] = await Promise.all([
    getProfile(locale),
    getExperiences(locale),
    getSkillCategories(locale),
    getEducation(locale)
  ]);

  return (
    <>
      <PersonJsonLd
        url={`${requireEnv('SITE_URL')}/${locale}`}
        profile={profile}
        experiences={experiences}
        education={education}
        categories={categories}
      />
      <Hero profile={profile} />
      <Reveal>
        <About profile={profile} />
      </Reveal>
      <Experience intro={profile.roleIntro} experiences={experiences} />
      <Skills categories={categories} />
      <Reveal>
        <Education
          entries={education}
          backgroundPath={profile.educationBackgroundPath}
        />
      </Reveal>
      <Reveal>
        <Contact profile={profile} />
      </Reveal>
    </>
  );
};

export default HomePage;
