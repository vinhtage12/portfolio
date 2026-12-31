import { Container } from '@components/Container';
import { SectionHeading } from '@components/SectionHeading';
import { getProfile } from '@modules/profile/queries';
import { Badge } from '@ui/badge';
import { getLocale, getTranslations } from 'next-intl/server';

export const About = async () => {
  const t = await getTranslations('about');
  const locale = await getLocale();
  const profile = await getProfile(locale);

  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-24">
      <Container>
        <SectionHeading
          eyebrow={t('eyebrow')}
          title={profile.aboutTitle}
          description={profile.aboutBody}
        />

        <div className="mt-8 flex flex-wrap gap-2">
          {profile.aboutTags.map(tag => {
            return <Badge key={tag}>{tag}</Badge>;
          })}
        </div>
      </Container>
    </section>
  );
};
