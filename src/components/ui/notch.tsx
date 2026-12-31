'use client';

import { cn } from '@lib/cn';
import { Primitive } from '@radix-ui/react-primitive';
import { cva } from 'class-variance-authority';

import type { VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

const notchVariants = cva('notch', {
  variants: {
    corner: {
      topLeft: 'notch-tl pr-3 pb-3',
      topRight: 'notch-tr pb-3 pl-3',
      bottomLeft: 'notch-bl pt-3 pr-3',
      bottomRight: 'notch-br pt-3 pl-3'
    }
  }
});

interface INotchProps
  extends ComponentProps<typeof Primitive.div>,
    Required<VariantProps<typeof notchVariants>> {}

/** A corner cut out of the parent block. See "Inverted corners" in globals.css. */
export const Notch = ({ corner, className, ...props }: INotchProps) => {
  return (
    <Primitive.div
      className={cn(notchVariants({ corner }), className)}
      {...props}
    />
  );
};
