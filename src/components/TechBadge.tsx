import { fileUrl } from '@lib/files';
import { Badge } from '@ui/badge';
import { Blocks } from 'lucide-react';
import Image from 'next/image';

export interface ITechnology {
  name: string;
  icon: string | null;
}

interface ITechBadgeProps extends ITechnology {
  title?: string;
}

export const TechBadge = ({ name, icon, title }: ITechBadgeProps) => {
  return (
    <Badge variant="tech" title={title}>
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-black/10">
        {icon && (
          <Image
            src={fileUrl(icon)}
            alt=""
            width={12}
            height={12}
            unoptimized
          />
        )}
        {!icon && (
          <Blocks aria-hidden="true" className="h-3 w-3 text-brand-700" />
        )}
      </span>
      {name}
    </Badge>
  );
};
