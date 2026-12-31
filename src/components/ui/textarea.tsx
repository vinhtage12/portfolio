import { cn } from '@lib/cn';

import { CONTROL } from './control';

import type { ComponentProps } from 'react';

export const Textarea = ({
  className,
  ...props
}: ComponentProps<'textarea'>) => {
  return (
    <textarea
      className={cn(
        CONTROL,
        'field-sizing-content block max-h-96 min-h-32 resize-y px-3.5 py-3',
        className
      )}
      {...props}
    />
  );
};
