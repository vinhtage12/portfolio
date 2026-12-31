'use client';

import { cn } from '@lib/cn';
import { Primitive } from '@radix-ui/react-primitive';

import type { ComponentProps } from 'react';

export const Skeleton = ({
  className,
  ...props
}: ComponentProps<typeof Primitive.div>) => {
  return (
    <Primitive.div
      className={cn(
        'animate-pulse rounded-lg bg-foreground/10 motion-reduce:animate-none',
        className
      )}
      {...props}
    />
  );
};
