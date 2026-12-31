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
      className={cn('rounded-2xl bg-card text-foreground', className)}
      {...props}
    />
  );
};
