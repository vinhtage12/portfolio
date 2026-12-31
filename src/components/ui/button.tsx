'use client';

import { cn } from '@lib/cn';
import { Primitive } from '@radix-ui/react-primitive';
import { cva } from 'class-variance-authority';

import type { VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-primary text-primary-foreground hover:opacity-90',
        outline: 'border border-border text-foreground hover:bg-muted',
        ghost: 'text-foreground hover:bg-muted',
        surface: 'bg-card text-foreground ring-1 ring-border hover:bg-muted'
      },
      size: {
        chip: 'h-9 gap-1.5 px-3 text-sm',
        pill: 'px-4 py-2 text-sm',
        md: 'h-11 px-6 text-sm',
        lg: 'h-12 px-8 text-base',
        icon: 'h-9 w-9',
        floating: 'h-11 w-11 shadow-lg'
      }
    },
    defaultVariants: { variant: 'primary', size: 'md' }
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
