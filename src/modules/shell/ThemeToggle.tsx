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
      variant="outline"
      size="icon"
      onClick={toggleTheme}
      aria-label={t('toggleTheme')}
    >
      <Sun className="hidden h-4.5 w-4.5 dark:block" />
      <Moon className="h-4.5 w-4.5 dark:hidden" />
    </Button>
  );
};
