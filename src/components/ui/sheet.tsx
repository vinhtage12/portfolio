'use client';

import { cn } from '@lib/cn';
import { Button } from '@ui/button';
import { ScrollArea } from '@ui/scroll-area';
import { X } from 'lucide-react';
import { Dialog as RadixDialog } from 'radix-ui';

import type { ReactNode } from 'react';

export const Sheet = RadixDialog.Root;
export const SheetTrigger = RadixDialog.Trigger;
export const SheetClose = RadixDialog.Close;

interface ISheetContentProps {
  children: ReactNode;
  className?: string;
  title: string;
  description?: string;
  closeLabel: string;
}

export const SheetContent = ({
  children,
  className,
  title,
  description,
  closeLabel
}: ISheetContentProps) => {
  return (
    <RadixDialog.Portal>
      <RadixDialog.Overlay className="fixed inset-0 z-50 bg-black/60" />
      <RadixDialog.Content
        className={cn(
          'fixed inset-y-0 right-0 z-50 w-full max-w-xs bg-card text-foreground shadow-raised outline-none',
          className
        )}
        {...(!description && { 'aria-describedby': undefined })}
      >
        <ScrollArea className="h-full">
          <div className="flex flex-col gap-6 p-5 sm:p-7">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <RadixDialog.Title className="font-bold text-2xl tracking-tight">
                  {title}
                </RadixDialog.Title>
                {description && (
                  <RadixDialog.Description className="mt-1 text-muted-foreground">
                    {description}
                  </RadixDialog.Description>
                )}
              </div>
              <RadixDialog.Close asChild>
                <Button variant="ghost" size="icon" aria-label={closeLabel}>
                  <X className="size-5" />
                </Button>
              </RadixDialog.Close>
            </div>
            {children}
          </div>
        </ScrollArea>
      </RadixDialog.Content>
    </RadixDialog.Portal>
  );
};
