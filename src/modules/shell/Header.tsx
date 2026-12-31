import { Container } from '@components/Container';
import { Link } from '@i18n/navigation';
import { fileUrl } from '@lib/files';
import { getProfile } from '@modules/profile/queries';
import { Button } from '@ui/button';
import { Skeleton } from '@ui/skeleton';
import Image from 'next/image';
import { getLocale, getTranslations } from 'next-intl/server';

import { NAV_SECTIONS, SectionId } from './constants';
import { LocaleSwitcher } from './LocaleSwitcher';
import { MobileNav } from './MobileNav';
import { ReadingProgress } from './ReadingProgress';
import { ThemeToggle } from './ThemeToggle';

export const Header = async () => {
  const t = await getTranslations('nav');
  const locale = await getLocale();
  const profile = await getProfile(locale);

  return (
    <header className="sticky top-0 z-40 bg-background">
      <Container className="flex h-17 items-center justify-between gap-4">
        <Link href="/" className="flex min-w-0 items-center gap-2.5 font-bold">
          <Image
            src={fileUrl(profile.avatarPath)}
            alt=""
            width={36}
            height={36}
            className="shrink-0 rounded-full"
          />
          <span className="truncate" title={profile.name}>
            {profile.name}
          </span>
        </Link>

        <nav aria-label={t('main')} className="hidden gap-1 lg:flex">
          {NAV_SECTIONS.map(id => {
            return (
              <Button key={id} asChild variant="ghost" className="font-medium">
                <a href={`#${id}`}>{t(id)}</a>
              </Button>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-1">
          <div className="hidden lg:flex">
            <LocaleSwitcher />
            <ThemeToggle />
          </div>
          <Button asChild>
            <a href={`#${SectionId.Contact}`}>{t('sendJd')}</a>
          </Button>
          <MobileNav />
        </div>
      </Container>
      <ReadingProgress />
    </header>
  );
};

export const HeaderSkeleton = () => {
  return (
    <div aria-busy="true" className="sticky top-0 z-40 bg-background">
      <Container className="flex h-17 items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <Skeleton className="size-9 rounded-full" />
          <Skeleton className="h-5 w-36" />
        </div>
        <Skeleton className="hidden h-5 w-80 lg:block" />
        <Skeleton className="h-11 w-24 rounded-xl" />
      </Container>
    </div>
  );
};
