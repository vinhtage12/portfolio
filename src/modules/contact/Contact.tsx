import { GithubIcon, LinkedinIcon } from '@components/icons';
import { Panel } from '@components/Panel';
import { getProfile } from '@modules/profile/queries';
import { SectionId } from '@modules/shell/constants';
import { Button } from '@ui/button';
import { Card } from '@ui/card';
import { IconTile } from '@ui/icon-tile';
import { Notch } from '@ui/notch';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';

import { CopyEmailButton } from './CopyEmailButton';

import type { ReactNode } from 'react';

export const Contact = async () => {
  const t = await getTranslations('contact');
  const profile = await getProfile(await getLocale());
  const subject = encodeURIComponent(t('mailSubject'));

  return (
    <Panel
      tone="stage"
      id={SectionId.Contact}
      className="pt-12 pb-44 sm:pb-28 lg:pt-22"
    >
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-18">
        <div className="grid gap-5.5">
          <h2 className="text-balance font-extrabold text-heading leading-tight tracking-tight lg:text-5xl">
            {profile.isOpenToWork ? t('titleOpen') : t('title')}
          </h2>
          <p className="text-lg">{t('description')}</p>
        </div>
        <Card className="grid gap-5 p-5.5 shadow-raised [--ring:var(--primary)] sm:p-8">
          <dl className="grid gap-4">
            <ContactRow icon={<Mail />} label={t('email')}>
              {profile.email}
            </ContactRow>
            <ContactRow icon={<Phone />} label={t('phone')}>
              {profile.phone}
            </ContactRow>
            <ContactRow icon={<MapPin />} label={t('location')}>
              {profile.location}
            </ContactRow>
          </dl>
          <Button asChild size="lg">
            <a href={`mailto:${profile.email}?subject=${subject}`}>
              <Send className="size-4" />
              {t('sendJd')}
            </a>
          </Button>
        </Card>
      </div>
      <Notch
        corner="bottomLeft"
        className="flex max-w-[calc(100%-3rem)] flex-wrap gap-2.5 pt-4 pr-4 [--ring:var(--primary)]"
      >
        <CopyEmailButton email={profile.email} />
        <Button asChild variant="outline">
          <a href={profile.linkedinUrl} target="_blank" rel="noreferrer">
            <LinkedinIcon className="size-4" />
            LinkedIn
          </a>
        </Button>
        {profile.githubUrl && (
          <Button asChild variant="outline">
            <a href={profile.githubUrl} target="_blank" rel="noreferrer">
              <GithubIcon className="size-4" />
              GitHub
            </a>
          </Button>
        )}
      </Notch>
    </Panel>
  );
};

interface IContactRowProps {
  icon: ReactNode;
  label: string;
  children: ReactNode;
}

const ContactRow = ({ icon, label, children }: IContactRowProps) => {
  return (
    <div className="flex items-center gap-3.5">
      <IconTile size="md">{icon}</IconTile>
      <div className="min-w-0">
        <dt className="text-muted-foreground text-sm">{label}</dt>
        <dd className="wrap-anywhere font-semibold">{children}</dd>
      </div>
    </div>
  );
};
