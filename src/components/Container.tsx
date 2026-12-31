'use client';

import { cn } from '@lib/cn';
import { Primitive } from '@radix-ui/react-primitive';

import type { ComponentProps } from 'react';

export const Container = ({
  className,
  ...props
}: ComponentProps<typeof Primitive.div>) => {
  return (
    <Primitive.div
      className={cn('mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8', className)}
      {...props}
    />
  );
};
