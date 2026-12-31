import { type ClassValue, clsx } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

// Without this, `text-display` would be read as a color and merged away.
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: { 'font-size': [{ text: ['display', 'heading', 'figure'] }] }
  }
});

export const cn = (...inputs: ClassValue[]) => {
  return twMerge(clsx(inputs));
};
