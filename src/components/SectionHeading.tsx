import { IconTile } from '@ui/icon-tile';

import type { ReactNode } from 'react';

interface ISectionHeadingProps {
  icon: ReactNode;
  title: string;
  description?: string;
}

export const SectionHeading = ({
  icon,
  title,
  description
}: ISectionHeadingProps) => {
  return (
    <header className="mb-7 flex items-start gap-3.5 sm:mb-10 sm:items-center sm:gap-5">
      <IconTile tone="stage" size="lg">
        {icon}
      </IconTile>
      <div>
        <h2 className="text-balance font-bold text-heading tracking-tight">
          {title}
        </h2>
        {description && <p className="text-foreground/80">{description}</p>}
      </div>
    </header>
  );
};
