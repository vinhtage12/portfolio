import { fileUrl } from '@lib/files';
import { Badge } from '@ui/badge';

import type { BadgeVariants } from '@ui/badge';

export interface ITechnology {
  name: string;
  icon: string | null;
}

interface ITechIconProps {
  icon: string | null;
}

/** A one-color logo that takes the text color around it. */
export const TechIcon = ({ icon }: ITechIconProps) => {
  if (!icon) {
    return null;
  }
  return (
    <span
      aria-hidden="true"
      className="size-4 shrink-0 bg-current mask-center mask-contain mask-no-repeat"
      style={{ maskImage: `url("${fileUrl(icon)}")` }}
    />
  );
};

interface ITechListProps extends BadgeVariants {
  technologies: ITechnology[];
}

export const TechList = ({ technologies, ...badge }: ITechListProps) => {
  return (
    <ul className="flex flex-wrap gap-2">
      {technologies.map(({ name, icon }) => {
        return (
          <Badge key={name} asChild {...badge}>
            <li>
              <span className="contents text-primary">
                <TechIcon icon={icon} />
              </span>
              {name}
            </li>
          </Badge>
        );
      })}
    </ul>
  );
};
