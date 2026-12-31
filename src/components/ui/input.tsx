import { cn } from '@lib/cn';
import { Primitive } from '@radix-ui/react-primitive';

import { CONTROL } from './control';

import type { LucideIcon } from 'lucide-react';
import type { ComponentProps } from 'react';

interface IInputProps extends ComponentProps<typeof Primitive.input> {
  icon: LucideIcon;
}

export const Input = ({ className, icon: Icon, ...props }: IInputProps) => {
  return (
    <div className="relative">
      <Icon
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-3.5 size-4.5 -translate-y-1/2 text-muted-foreground"
      />
      <Primitive.input
        className={cn(CONTROL, 'h-12 pr-3.5 pl-11', className)}
        {...props}
      />
    </div>
  );
};
