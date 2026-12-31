'use client';

import { cn } from '@lib/cn';
import { ScrollArea as RadixScrollArea } from 'radix-ui';

import type { ComponentProps } from 'react';

export const ScrollArea = ({
  className,
  children,
  ...props
}: ComponentProps<typeof RadixScrollArea.Root>) => {
  return (
    <RadixScrollArea.Root
      className={cn('relative overflow-hidden', className)}
      {...props}
    >
      {/* Radix sizes its inner div to the widest line; block keeps it at full width. */}
      <RadixScrollArea.Viewport className="size-full [&>div]:block!">
        {children}
      </RadixScrollArea.Viewport>
      <RadixScrollArea.Scrollbar
        orientation="vertical"
        className="flex w-2.5 touch-none p-0.5"
      >
        <RadixScrollArea.Thumb className="flex-1 rounded-full bg-input" />
      </RadixScrollArea.Scrollbar>
    </RadixScrollArea.Root>
  );
};
