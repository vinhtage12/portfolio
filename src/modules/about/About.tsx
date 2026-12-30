import { Container } from '@components/Container';
import { SectionHeading } from '@components/SectionHeading';
import { Badge } from '@ui/badge';
import { getTranslations } from 'next-intl/server';

import type { IProfile } from '@modules/content';

interface IAboutProps {
  profile: IProfile;
}

export const About = async ({ profile }: IAboutProps) => {
  const t = await getTranslations('about');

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
