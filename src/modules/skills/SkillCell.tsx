import { cn } from '@lib/cn';
import { IconTile } from '@ui/icon-tile';
import { Notch } from '@ui/notch';

import type { ComponentProps, ReactNode } from 'react';

interface ISkillCellProps extends ComponentProps<'div'> {
  icon: ReactNode;
}

/** A cell of the skills grid, with its icon in the cut corner. Colors: `--cell`, `--cell-foreground`. */
export const SkillCell = ({
  icon,
  className,
  children,
  ...props
}: ISkillCellProps) => {
  return (
    <div
      className={cn(
        'relative col-span-full flex flex-col gap-3.5 overflow-clip rounded-[1.75rem] bg-(--cell) p-5.5 sm:p-7',
        className
      )}
      {...props}
    >
      <Notch corner="topRight">
        <IconTile className="size-12 rounded-2xl bg-(--cell) text-(--cell-foreground,var(--foreground))">
          {icon}
        </IconTile>
      </Notch>
      {children}
    </div>
  );
};
