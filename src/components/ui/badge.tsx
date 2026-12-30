import { cn } from '@lib/cn';

export const Badge = ({
  children,
  className
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full bg-secondary px-3 py-1 text-xs font-medium text-secondary-foreground',
        className
      )}
    >
      {children}
    </span>
  );
};
