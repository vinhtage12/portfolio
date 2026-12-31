'use client';

import { cn } from '@lib/cn';
import { Check, ChevronDown } from 'lucide-react';
import { Select as RadixSelect } from 'radix-ui';

import { CONTROL } from './control';

import type { LucideIcon } from 'lucide-react';
import type { ComponentProps } from 'react';

export const Select = RadixSelect.Root;

interface ISelectTriggerProps
  extends ComponentProps<typeof RadixSelect.Trigger> {
  icon: LucideIcon;
  placeholder: string;
}

export const SelectTrigger = ({
  className,
  icon: Icon,
  placeholder,
  ...props
}: ISelectTriggerProps) => {
  return (
    <RadixSelect.Trigger
      className={cn(
        CONTROL,
        'group flex h-12 cursor-pointer items-center gap-2.5 px-3.5 text-left data-placeholder:text-muted-foreground',
        className
      )}
      {...props}
    >
      <Icon
        aria-hidden="true"
        className="size-4.5 shrink-0 text-muted-foreground"
      />
      <span className="min-w-0 flex-1 truncate">
        <RadixSelect.Value placeholder={placeholder} />
      </span>
      <ChevronDown
        aria-hidden="true"
        className="size-4.5 shrink-0 text-muted-foreground transition-transform group-data-[state=open]:rotate-180"
      />
    </RadixSelect.Trigger>
  );
};

export const SelectContent = ({
  className,
  children,
  ...props
}: ComponentProps<typeof RadixSelect.Content>) => {
  return (
    <RadixSelect.Portal>
      <RadixSelect.Content
        position="popper"
        sideOffset={6}
        className={cn(
          'z-50 max-h-(--radix-select-content-available-height) w-(--radix-select-trigger-width) overflow-hidden rounded-xl border border-border bg-card text-foreground shadow-raised',
          className
        )}
        {...props}
      >
        <RadixSelect.Viewport className="p-1.5">
          {children}
        </RadixSelect.Viewport>
      </RadixSelect.Content>
    </RadixSelect.Portal>
  );
};

export const SelectItem = ({
  className,
  children,
  ...props
}: ComponentProps<typeof RadixSelect.Item>) => {
  return (
    <RadixSelect.Item
      className={cn(
        'flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-lg px-3 outline-none data-highlighted:bg-mint data-[state=checked]:font-semibold',
        className
      )}
      {...props}
    >
      <RadixSelect.ItemText>{children}</RadixSelect.ItemText>
      <RadixSelect.ItemIndicator>
        <Check aria-hidden="true" className="size-4.5 text-primary" />
      </RadixSelect.ItemIndicator>
    </RadixSelect.Item>
  );
};
