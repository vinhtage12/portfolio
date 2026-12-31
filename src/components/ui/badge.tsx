'use client';

import { cn } from '@lib/cn';
import { Primitive } from '@radix-ui/react-primitive';
import { cva } from 'class-variance-authority';

import type { VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

export const badgeVariants = cva('inline-flex items-center rounded-full', {
  variants: {
    variant: {
      secondary:
        'bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground',
      tech: 'gap-1.5 bg-secondary py-1 pr-3 pl-1 text-xs font-medium text-secondary-foreground',
      outline:
        'gap-2 border border-border px-4 py-2 text-sm font-medium text-foreground'
    }
  },
  defaultVariants: { variant: 'secondary' }
});

interface IBadgeProps
  extends ComponentProps<typeof Primitive.span>,
    VariantProps<typeof badgeVariants> {}

export const Badge = ({ variant, className, ...props }: IBadgeProps) => {
  return (
    <Primitive.span
      className={cn(badgeVariants({ variant }), className)}
      {...props}
    />
  );
};
