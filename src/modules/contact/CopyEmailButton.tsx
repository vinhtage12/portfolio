'use client';

import { useState } from 'react';
import { CheckIcon, MailIcon } from '@components/icons';
import { Button } from '@ui/button';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger
} from '@ui/tooltip';
import { useTranslations } from 'next-intl';

const COPIED_MS = 1500;

interface ICopyEmailButtonProps {
  email: string;
}

export const CopyEmailButton = ({ email }: ICopyEmailButtonProps) => {
  const [copied, setCopied] = useState(false);
  const t = useTranslations('contact');

  return (
    <TooltipProvider>
      <Tooltip open={copied ? true : undefined}>
        <TooltipTrigger asChild>
          <Button
            variant="outline"
            size="pill"
            aria-label={t('copyEmail')}
            onClick={async () => {
              await navigator.clipboard.writeText(email);
              setCopied(true);
              setTimeout(() => {
                return setCopied(false);
              }, COPIED_MS);
            }}
          >
            {copied ? (
              <CheckIcon className="h-4 w-4" />
            ) : (
              <MailIcon className="h-4 w-4" />
            )}
            {email}
          </Button>
        </TooltipTrigger>
        <TooltipContent>{t('emailCopied')}</TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};
