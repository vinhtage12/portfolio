import { cn } from '@lib/cn';
import Image from 'next/image';

interface IAvatarProps {
  src: string;
  alt: string;
  className?: string;
}

export const Avatar = ({ src, alt, className }: IAvatarProps) => {
  return (
    <div
      className={cn(
        'relative aspect-square overflow-hidden rounded-3xl bg-muted',
        className
      )}
    >
      <Image
        src={src}
        alt={alt}
        fill
        preload
        fetchPriority="high"
        sizes="(min-width: 1024px) 480px, (min-width: 640px) 384px, 320px"
        className="object-cover"
      />
    </div>
  );
};
