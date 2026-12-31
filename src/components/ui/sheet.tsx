'use client';

import { CloseIcon } from '@components/icons';
import { cn } from '@lib/cn';
import { Button } from '@ui/button';
import { Dialog as RadixDialog } from 'radix-ui';

import type { ReactNode } from 'react';

export const Sheet = RadixDialog.Root;
export const SheetTrigger = RadixDialog.Trigger;
export const SheetClose = RadixDialog.Close;

interface ISheetContentProps {
  children: ReactNode;
  className?: string;
  title: string;
  closeLabel: string;
}

export const SheetContent = ({
  children,
  className,
  title,
  closeLabel
}: ISheetContentProps) => {
  return (
    <RadixDialog.Portal>
      <RadixDialog.Overlay className="fixed inset-0 z-50 bg-foreground/30 backdrop-blur-sm" />
      <RadixDialog.Content
        className={cn(
          'fixed inset-y-0 right-0 z-50 flex w-full max-w-xs flex-col gap-6 bg-background p-6 shadow-xl outline-none',
          className
        )}
      >
        <RadixDialog.Title className="sr-only">{title}</RadixDialog.Title>
        <RadixDialog.Close asChild>
          <Button
            variant="ghost"
            size="icon"
            aria-label={closeLabel}
            className="ml-auto"
          >
            <CloseIcon className="h-5 w-5" />
          </Button>
        </RadixDialog.Close>
        {children}
      </RadixDialog.Content>
    </RadixDialog.Portal>
  );
};
