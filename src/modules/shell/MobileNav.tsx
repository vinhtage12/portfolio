'use client';

import { useState } from 'react';
import { MenuIcon } from '@components/icons';
import { cn } from '@lib/cn';
import { Sheet, SheetClose, SheetContent, SheetTrigger } from '@ui/sheet';
import { useTranslations } from 'next-intl';

import { NAV_SECTIONS } from './constants';

export const MobileNav = () => {
  const [open, setOpen] = useState(false);
  const t = useTranslations('nav');

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <button
          type="button"
          aria-label={t('toggleMenu')}
          className={cn(
            'inline-flex h-9 w-9 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden'
          )}
        >
          <MenuIcon className="h-5 w-5" />
        </button>
      </SheetTrigger>
      <SheetContent closeLabel={t('toggleMenu')}>
        <nav className="flex flex-col gap-4">
          {NAV_SECTIONS.map(id => {
            return (
              <SheetClose key={id} asChild>
                <a
                  href={`#${id}`}
                  className="text-lg font-medium text-foreground transition-colors hover:text-primary"
                >
                  {t(id)}
                </a>
              </SheetClose>
            );
          })}
        </nav>
      </SheetContent>
    </Sheet>
  );
};
