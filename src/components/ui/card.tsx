'use client';

import { cn } from '@lib/cn';
import { Primitive } from '@radix-ui/react-primitive';

import type { ComponentProps } from 'react';

export const Card = ({
  className,
  ...props
}: ComponentProps<typeof Primitive.div>) => {
  return (
    <Primitive.div
      className={cn(
        'rounded-2xl border border-border bg-card p-6 shadow-sm transition-colors sm:p-8',
        className
      )}
      {...props}
    />
  );
};

export const CardTitle = ({
  className,
  ...props
}: ComponentProps<typeof Primitive.h3>) => {
  return (
    <Primitive.h3
      className={cn('text-lg font-semibold text-foreground', className)}
      {...props}
    />
  );
};

export const CardDescription = ({
  className,
  ...props
}: ComponentProps<typeof Primitive.p>) => {
  return (
    <Primitive.p
      className={cn('text-sm text-muted-foreground', className)}
      {...props}
    />
  );
};
