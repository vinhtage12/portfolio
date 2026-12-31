'use client';

import { Button } from '@ui/button';
import { Moon, Sun } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { THEME_STORAGE_KEY } from './constants';

export const ThemeToggle = () => {
  const t = useTranslations('nav');

  // The `.dark` class on <html> is the only state; CSS picks the icon.
  const toggleTheme = () => {
    const isDark = document.documentElement.classList.toggle('dark');
    window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={t('toggleTheme')}
    >
      <Sun className="hidden size-4.5 dark:block" />
      <Moon className="size-4.5 dark:hidden" />
    </Button>
  );
};
