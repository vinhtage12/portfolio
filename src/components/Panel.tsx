import { cn } from '@lib/cn';
import { cva } from 'class-variance-authority';

import type { VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

const panelVariants = cva(
  'relative mx-auto w-[calc(100%-1rem)] max-w-322 overflow-clip rounded-[1.75rem] px-5 sm:w-[calc(100%-2rem)] sm:rounded-[2.5rem] sm:px-8 lg:px-16',
  {
    variants: {
      tone: {
        stage:
          'bg-stage text-stage-foreground [--ring:var(--stage-foreground)]',
        sun: 'bg-sun'
      }
    }
  }
);

interface IPanelProps
  extends ComponentProps<'section'>,
    Required<VariantProps<typeof panelVariants>> {}

/** A chapter of the page on its own color. */
export const Panel = ({ tone, className, ...props }: IPanelProps) => {
  return (
    <section className={cn(panelVariants({ tone }), className)} {...props} />
  );
};
