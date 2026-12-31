import { cn } from '@lib/cn';

interface ISectionHeadingProps {
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
}

export const SectionHeading = ({
  eyebrow,
  title,
  description,
  className
}: ISectionHeadingProps) => {
  return (
    <div className={cn('max-w-2xl', className)}>
      {eyebrow && (
        <p className="text-sm font-medium uppercase tracking-wider text-primary">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-2 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-7 text-muted-foreground">
          {description}
        </p>
      )}
    </div>
  );
};
