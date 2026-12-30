'use client';

import { MoonIcon, SunIcon } from '@components/icons';
import { cn } from '@lib/cn';
import { useTranslations } from 'next-intl';

import { THEME_STORAGE_KEY } from './constants';

export const ThemeToggle = ({ className }: { className?: string }) => {
  const t = useTranslations('nav');

  // The `.dark` class on <html> is the only state; CSS picks the icon.
  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle('dark');
    window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={t('toggleTheme')}
      className={cn(
        'inline-flex h-9 w-9 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        className
      )}
    >
      <SunIcon className="hidden h-4.5 w-4.5 dark:block" />
      <MoonIcon className="h-4.5 w-4.5 dark:hidden" />
    </button>
  );
};
