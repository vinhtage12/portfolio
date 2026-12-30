import { storageUrl } from '@lib/supabase';
import { Blocks } from 'lucide-react';
import Image from 'next/image';

interface ITechBadgeProps {
  name: string;
  icon: string | null;
  title?: string;
}

export const TechBadge = ({ name, icon, title }: ITechBadgeProps) => {
  return (
    <span
      title={title}
      className="inline-flex items-center gap-1.5 rounded-full bg-secondary py-1 pr-3 pl-1 text-xs font-medium text-secondary-foreground"
    >
      <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white ring-1 ring-black/10">
        {icon && (
          <Image
            src={storageUrl(icon)}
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
    </span>
  );
};
