'use client';

import { useSyncExternalStore } from 'react';

const PRECISION = 1000;

const subscribe = (onChange: () => void) => {
  // The page also grows by itself when streamed content replaces the skeleton.
  const observer = new ResizeObserver(onChange);
  observer.observe(document.body);
  window.addEventListener('scroll', onChange, { passive: true });
  window.addEventListener('resize', onChange);
  return () => {
    observer.disconnect();
    window.removeEventListener('scroll', onChange);
    window.removeEventListener('resize', onChange);
  };
};

/** Share of the page already scrolled, 0 to 1. Rounded, so tiny moves do not render. */
const getProgress = () => {
  const { scrollHeight, clientHeight, scrollTop } = document.documentElement;
  const distance = scrollHeight - clientHeight;
  if (distance <= 0) {
    return 0;
  }
  // Safari scrolls past both ends.
  const ratio = Math.min(1, Math.max(0, scrollTop / distance));
  return Math.round(ratio * PRECISION) / PRECISION;
};

const getServerProgress = () => {
  return 0;
};

/** Decorative: the browser's scroll bar already tells assistive tech the position. */
export const ReadingProgress = () => {
  const progress = useSyncExternalStore(
    subscribe,
    getProgress,
    getServerProgress
  );

  return (
    <div
      aria-hidden="true"
      data-slot="reading-progress"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-0.75 origin-left bg-accent"
      style={{ transform: `scaleX(${progress})` }}
    />
  );
};
