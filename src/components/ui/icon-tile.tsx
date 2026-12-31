'use client';

import { cn } from '@lib/cn';
import { Primitive } from '@radix-ui/react-primitive';
import { cva } from 'class-variance-authority';

import type { VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

const iconTileVariants = cva('inline-grid shrink-0 place-items-center', {
  variants: {
    tone: {
      mint: 'bg-mint text-primary',
      card: 'bg-card text-primary',
      sun: 'bg-sun text-foreground',
      stage: 'bg-stage text-stage-foreground',
      outline: 'border border-stage-border',
      accent: 'bg-accent text-accent-foreground'
    },
    size: {
      sm: 'size-9 rounded-lg [&_svg]:size-4.5',
      md: 'size-11 rounded-xl [&_svg]:size-5',
      lg: 'size-12 rounded-2xl sm:size-15 [&_svg]:size-6.5'
    }
  },
  defaultVariants: { tone: 'mint', size: 'sm' }
});

interface IIconTileProps
  extends ComponentProps<typeof Primitive.span>,
    VariantProps<typeof iconTileVariants> {}

export const IconTile = ({
  tone,
  size,
  className,
  ...props
}: IIconTileProps) => {
  return (
    <Primitive.span
      className={cn(iconTileVariants({ tone, size }), className)}
      {...props}
    />
  );
};
