'use client';

import { useEffect, useRef } from 'react';
import Script from 'next/script';
import { useLocale } from 'next-intl';

const SCRIPT_URL =
  'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

interface ITurnstileOptions {
  sitekey: string;
  language: string;
  theme: 'light' | 'dark';
  size: 'flexible';
  appearance: 'interaction-only';
}

interface ITurnstileApi {
  render: (container: HTMLElement, options: ITurnstileOptions) => string;
  remove: (widgetId: string) => void;
}

declare global {
  interface Window {
    turnstile?: ITurnstileApi;
  }
}

interface ITurnstileProps {
  siteKey: string;
}

/**
 * Bot check. It adds a hidden input with the token to the form around it, and shows
 * only when the visitor has to click. A token works once: change `key` for a new one.
 */
export const Turnstile = ({ siteKey }: ITurnstileProps) => {
  const locale = useLocale();
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetRef = useRef<string>(undefined);

  useEffect(() => {
    return () => {
      if (widgetRef.current) {
        window.turnstile?.remove(widgetRef.current);
        widgetRef.current = undefined;
      }
    };
  }, []);

  const onReady = () => {
    if (!containerRef.current || widgetRef.current) {
      return;
    }
    const isDark = document.documentElement.classList.contains('dark');
    widgetRef.current = window.turnstile?.render(containerRef.current, {
      sitekey: siteKey,
      language: locale,
      theme: isDark ? 'dark' : 'light',
      size: 'flexible',
      appearance: 'interaction-only'
    });
  };

  return (
    <>
      <Script src={SCRIPT_URL} strategy="lazyOnload" onReady={onReady} />
      <div ref={containerRef} className="empty:hidden" />
    </>
  );
};
