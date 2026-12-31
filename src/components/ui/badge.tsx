'use client';

import { cn } from '@lib/cn';
import { Primitive } from '@radix-ui/react-primitive';
import { cva } from 'class-variance-authority';

import type { VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

export const badgeVariants = cva(
  'inline-flex items-center gap-2 whitespace-nowrap rounded-lg text-foreground',
  {
    variants: {
      tone: { muted: 'bg-muted', page: 'bg-background', card: 'bg-card' },
      size: {
        md: 'px-2.5 py-1 text-sm',
        lg: 'px-3.5 py-2 font-semibold text-base'
      }
    },
    defaultVariants: { tone: 'muted', size: 'md' }
  }
);

export type BadgeVariants = VariantProps<typeof badgeVariants>;

interface IBadgeProps
  extends ComponentProps<typeof Primitive.span>,
    BadgeVariants {}

export const Badge = ({ tone, size, className, ...props }: IBadgeProps) => {
  return (
    <Primitive.span
      className={cn(badgeVariants({ tone, size }), className)}
      {...props}
    />
  );
};
