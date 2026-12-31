'use client';

import { cn } from '@lib/cn';
import { Label as RadixLabel } from 'radix-ui';

import type { ComponentProps } from 'react';

export const Label = ({
  className,
  ...props
}: ComponentProps<typeof RadixLabel.Root>) => {
  return (
    <RadixLabel.Root
      className={cn('select-none font-semibold', className)}
      {...props}
    />
  );
};
