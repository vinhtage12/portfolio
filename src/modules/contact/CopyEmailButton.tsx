'use client';

import { useState } from 'react';
import { Button } from '@ui/button';
import { Check, Copy } from 'lucide-react';
import { useTranslations } from 'next-intl';

const COPIED_MS = 1500;

interface ICopyEmailButtonProps {
  email: string;
}

export const CopyEmailButton = ({ email }: ICopyEmailButtonProps) => {
  const [isCopied, setIsCopied] = useState(false);
  const t = useTranslations('contact');

  const onCopy = async () => {
    await navigator.clipboard.writeText(email);
    setIsCopied(true);
    setTimeout(() => {
      setIsCopied(false);
    }, COPIED_MS);
  };

  return (
    <Button variant="outline" onClick={onCopy}>
      {isCopied && <Check className="size-4" />}
      {!isCopied && <Copy className="size-4" />}
      <span aria-live="polite">
        {isCopied ? t('emailCopied') : t('copyEmail')}
      </span>
    </Button>
  );
};
