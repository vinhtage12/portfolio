'use client';

import { useEffect, useState } from 'react';
import { LinkedinIcon, MailIcon, PhoneIcon } from '@components/icons';
import { Button } from '@ui/button';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, MessageCircle, X } from 'lucide-react';
import { useTranslations } from 'next-intl';

const SCROLL_TOP_OFFSET = 480;

interface IFloatingMenuProps {
  email: string;
  phone: string;
  linkedinUrl: string;
}

export const FloatingMenu = ({
  email,
  phone,
  linkedinUrl
}: IFloatingMenuProps) => {
  const t = useTranslations('floatingActions');
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > SCROLL_TOP_OFFSET);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      return window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <div className="fixed right-5 bottom-5 z-40 flex flex-col items-end gap-3 sm:right-8 sm:bottom-8">
      <AnimatePresence>
        {contactOpen && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.9 }}
            transition={{ duration: 0.15 }}
            className="flex flex-col items-end gap-2"
          >
            <Button asChild variant="surface" size="floating">
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('linkedin')}
              >
                <LinkedinIcon className="h-4.5 w-4.5" />
              </a>
            </Button>
            <Button asChild variant="surface" size="floating">
              <a
                href={`tel:${phone.replace(/\s/g, '')}`}
                aria-label={t('phone')}
              >
                <PhoneIcon className="h-4.5 w-4.5" />
              </a>
            </Button>
            <Button asChild variant="surface" size="floating">
              <a href={`mailto:${email}`} aria-label={t('email')}>
                <MailIcon className="h-4.5 w-4.5" />
              </a>
            </Button>
          </motion.div>
        )}
      </AnimatePresence>

      <Button
        size="floating"
        onClick={() => {
          return setContactOpen(open => {
            return !open;
          });
        }}
        aria-label={contactOpen ? t('closeContact') : t('openContact')}
      >
        {contactOpen && <X className="h-5 w-5" />}
        {!contactOpen && <MessageCircle className="h-5 w-5" />}
      </Button>

      <AnimatePresence>
        {showScrollTop && (
          <Button asChild variant="surface" size="floating">
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.15 }}
              onClick={() => {
                return window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label={t('scrollTop')}
            >
              <ArrowUp className="h-5 w-5" />
            </motion.button>
          </Button>
        )}
      </AnimatePresence>
    </div>
  );
};
