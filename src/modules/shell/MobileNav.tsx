'use client';

import { useState } from 'react';
import { MenuIcon } from '@components/icons';
import { Button } from '@ui/button';
import { Sheet, SheetClose, SheetContent, SheetTrigger } from '@ui/sheet';
import { useTranslations } from 'next-intl';

import { NAV_SECTIONS } from './constants';

export const MobileNav = () => {
  const [open, setOpen] = useState(false);
  const t = useTranslations('nav');

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="md:hidden"
          aria-label={t('toggleMenu')}
        >
          <MenuIcon className="h-5 w-5" />
        </Button>
      </SheetTrigger>
      <SheetContent title={t('toggleMenu')} closeLabel={t('toggleMenu')}>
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
