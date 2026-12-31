import { Panel } from '@components/Panel';
import { fileUrl } from '@lib/files';
import { getProfile } from '@modules/profile/queries';
import { SectionId } from '@modules/shell/constants';
import { Button } from '@ui/button';
import { Notch } from '@ui/notch';
import { BadgeCheck, CodeXml, Download, MapPin, Send } from 'lucide-react';
import Image from 'next/image';
import { getLocale, getTranslations } from 'next-intl/server';

import { CareerTimeline } from './CareerTimeline';

export const Hero = async () => {
  const t = await getTranslations('hero');
  const locale = await getLocale();
  const profile = await getProfile(locale);

  return (
    <Panel tone="stage" className="mt-1">
      <div className="grid items-center gap-10 py-10 md:grid-cols-[minmax(0,1fr)_250px] md:py-14 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-18 lg:pt-18">
        <div className="grid justify-items-start gap-5.5">
          <p className="flex items-center gap-2.5 font-semibold">
            <CodeXml aria-hidden="true" className="size-5 shrink-0" />
            {profile.role}
          </p>
          <h1 className="text-balance font-extrabold text-display tracking-tight">
            {profile.tagline}
          </h1>
          <p className="max-w-[56ch] text-lg">{profile.roleIntro}</p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <a href={`#${SectionId.Contact}`}>
                <Send className="size-4" />
                {t('sendJd')}
              </a>
            </Button>
            {profile.cvPath && (
              <Button asChild variant="stage" size="lg">
                <a href={fileUrl(profile.cvPath)} download>
                  <Download className="size-4" />
                  {t('downloadCv')}
                </a>
              </Button>
            )}
          </div>
        </div>

        <figure className="relative aspect-square overflow-clip rounded-4xl md:aspect-5/6">
          <Image
            src={fileUrl(profile.avatarPath)}
            alt={t('avatarAlt', { name: profile.name })}
            fill
            preload
            fetchPriority="high"
            sizes="(min-width: 1024px) 432px, (min-width: 768px) 300px, 95vw"
            className="object-cover object-top"
          />
          <Notch
            asChild
            corner="bottomLeft"
            className="max-w-[90%] pr-5 text-sm text-stage-foreground [--notch-bg:var(--stage)] lg:pt-4 lg:pr-6"
          >
            <figcaption className="grid gap-0.5">
              <strong className="text-lg">{profile.name}</strong>
              <span className="flex items-center gap-2">
                <MapPin aria-hidden="true" className="size-4 shrink-0" />
                {profile.location}
              </span>
              {profile.isOpenToWork && (
                <span className="flex items-center gap-2">
                  <BadgeCheck aria-hidden="true" className="size-4 shrink-0" />
                  {t('openToWork')}
                </span>
              )}
            </figcaption>
          </Notch>
        </figure>
      </div>
      <CareerTimeline />
    </Panel>
  );
};
