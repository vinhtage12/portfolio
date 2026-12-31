'use client';

import { cn } from '@lib/cn';
import { Primitive } from '@radix-ui/react-primitive';
import { cva } from 'class-variance-authority';

import type { VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-xl border border-transparent font-semibold transition-colors disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        accent: 'bg-accent text-accent-foreground hover:bg-accent-hover',
        outline: 'border-input bg-card text-foreground hover:bg-muted',
        stage:
          'border-stage-border text-stage-foreground hover:bg-stage-foreground/10',
        ghost: 'hover:bg-muted'
      },
      size: {
        md: 'min-h-11 px-4 py-2 text-sm',
        lg: 'min-h-12 px-6 py-2.5 text-base',
        icon: 'size-11'
      }
    },
    defaultVariants: { variant: 'accent', size: 'md' }
  }
);

interface IButtonProps
  extends ComponentProps<typeof Primitive.button>,
    VariantProps<typeof buttonVariants> {}

export const Button = ({
  variant,
  size,
  className,
  asChild,
  type,
  ...props
}: IButtonProps) => {
  return (
    <Primitive.button
      asChild={asChild}
      type={asChild ? type : (type ?? 'button')}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
};
