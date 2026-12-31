'use client';

import { Button } from '@ui/button';
import { Sheet, SheetClose, SheetContent, SheetTrigger } from '@ui/sheet';
import { Menu } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { NAV_SECTIONS } from './constants';
import { LocaleSwitcher } from './LocaleSwitcher';
import { ThemeToggle } from './ThemeToggle';

export const MobileNav = () => {
  const t = useTranslations('nav');

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          aria-label={t('openMenu')}
        >
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent title={t('menu')} closeLabel={t('closeMenu')}>
        <nav aria-label={t('main')} className="-mx-2 grid">
          {NAV_SECTIONS.map(id => {
            return (
              <SheetClose key={id} asChild>
                <a
                  href={`#${id}`}
                  className="flex min-h-12 items-center rounded-xl px-2 font-medium text-lg hover:bg-muted"
                >
                  {t(id)}
                </a>
              </SheetClose>
            );
          })}
        </nav>
        <div className="-mx-2 flex">
          <LocaleSwitcher />
          <ThemeToggle />
        </div>
      </SheetContent>
    </Sheet>
  );
};
