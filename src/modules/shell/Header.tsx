import { Container } from '@components/Container';
import { Link } from '@i18n/navigation';
import { getTranslations } from 'next-intl/server';

import { NAV_SECTIONS } from './constants';
import { LocaleSwitcher } from './LocaleSwitcher';
import { MobileNav } from './MobileNav';
import { ThemeToggle } from './ThemeToggle';

interface IHeaderProps {
  name: string;
}

export const Header = async ({ name }: IHeaderProps) => {
  const t = await getTranslations('nav');

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between">
        <Link
          href="/"
          className="text-base font-semibold tracking-tight text-foreground"
        >
          {name}
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_SECTIONS.map(id => {
            return (
              <a
                key={id}
                href={`#${id}`}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {t(id)}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <LocaleSwitcher />
          <ThemeToggle />
          <MobileNav />
        </div>
      </Container>
    </header>
  );
};
