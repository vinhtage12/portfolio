'use client';

import { useRef, useState } from 'react';
import { cn } from '@lib/cn';
import { Primitive } from '@radix-ui/react-primitive';
import { Button } from '@ui/button';
import { IconTile } from '@ui/icon-tile';
import { FileText, Upload, X } from 'lucide-react';

import type { ComponentProps } from 'react';

const KILOBYTE = 1024;
const MEGABYTE = KILOBYTE * KILOBYTE;

const formatSize = (bytes: number): string => {
  if (bytes < MEGABYTE) {
    return `${Math.max(1, Math.round(bytes / KILOBYTE))} KB`;
  }
  return `${(bytes / MEGABYTE).toFixed(1)} MB`;
};

interface IFileInputProps
  extends Omit<ComponentProps<typeof Primitive.input>, 'type' | 'onChange'> {
  prompt: string;
  hint: string;
  removeLabel: string;
}

/** The real input covers the box, so click, keyboard and drag and drop all come from the browser. */
export const FileInput = ({
  prompt,
  hint,
  removeLabel,
  className,
  ...props
}: IFileInputProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File>();

  const onRemove = () => {
    const input = inputRef.current;
    if (!input) {
      return;
    }
    input.value = '';
    // Clearing by code is silent, and the form listens for changes.
    input.dispatchEvent(new Event('change', { bubbles: true }));
    input.focus();
  };

  return (
    <div
      className={cn(
        'relative flex min-h-20 items-center gap-3.5 rounded-xl border border-input border-dashed bg-background px-4 py-3 transition-[border-color,box-shadow,background-color] hover:border-primary hover:bg-mint has-[input:focus-visible]:border-ring has-[input[aria-invalid=true]]:border-destructive has-[input:focus-visible]:ring-[3px] has-[input:focus-visible]:ring-ring/35',
        file && 'border-solid',
        className
      )}
    >
      <IconTile size="md">{file ? <FileText /> : <Upload />}</IconTile>
      <span className="grid min-w-0 flex-1">
        <span
          className={cn('font-semibold', file && 'truncate')}
          title={file?.name}
        >
          {file?.name ?? prompt}
        </span>
        <span className="text-muted-foreground text-sm">
          {file ? formatSize(file.size) : hint}
        </span>
      </span>
      <Primitive.input
        ref={inputRef}
        type="file"
        className="absolute inset-0 size-full cursor-pointer opacity-0"
        onChange={event => {
          setFile(event.target.files?.[0]);
        }}
        {...props}
      />
      {file && (
        <Button
          variant="ghost"
          size="icon"
          className="relative"
          aria-label={removeLabel}
          onClick={onRemove}
        >
          <X className="size-4.5" />
        </Button>
      )}
    </div>
  );
};
