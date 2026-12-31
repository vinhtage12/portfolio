import { GithubIcon, LinkedinIcon } from '@components/icons';
import { Panel } from '@components/Panel';
import { requireEnv } from '@lib/env';
import { getProfile } from '@modules/profile/queries';
import { SectionId } from '@modules/shell/constants';
import { Button } from '@ui/button';
import { Card } from '@ui/card';
import { IconTile } from '@ui/icon-tile';
import { Notch } from '@ui/notch';
import { FileText, Mail, Reply } from 'lucide-react';
import { getLocale, getTranslations } from 'next-intl/server';

import { CopyEmailButton } from './CopyEmailButton';
import { JdForm } from './JdForm';

const STEPS = [
  { id: 'stepForm', icon: <FileText /> },
  { id: 'stepInbox', icon: <Mail /> },
  { id: 'stepReply', icon: <Reply /> }
] as const;

export const Contact = async () => {
  const t = await getTranslations('contact');
  const profile = await getProfile(await getLocale());

  return (
    <Panel
      tone="stage"
      id={SectionId.Contact}
      className="pt-12 pb-44 sm:pb-28 lg:pt-22"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:gap-18">
        <div className="grid gap-5.5">
          <h2 className="text-balance font-extrabold text-heading leading-tight tracking-tight lg:text-5xl">
            {profile.isOpenToWork ? t('titleOpen') : t('title')}
          </h2>
          <p className="text-lg">{t('description')}</p>
          <ol className="grid gap-3">
            {STEPS.map(({ id, icon }) => {
              return (
                <li key={id} className="flex items-center gap-3.5">
                  <IconTile tone="outline" size="md">
                    {icon}
                  </IconTile>
                  {t(id)}
                </li>
              );
            })}
          </ol>
        </div>
        <Card className="p-5.5 shadow-raised [--ring:var(--primary)] sm:p-8">
          <JdForm turnstileSiteKey={requireEnv('TURNSTILE_SITE_KEY')} />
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
