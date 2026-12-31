'use client';

import { motion, useReducedMotion } from 'framer-motion';

import type { ReactNode } from 'react';

interface IRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export const Reveal = ({ children, delay = 0, className }: IRevealProps) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      // The server renders the hidden state, so the animation must always run;
      // with reduced motion it just finishes at once.
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={
        prefersReducedMotion
          ? { duration: 0 }
          : { duration: 0.5, delay, ease: 'easeOut' }
      }
    >
      {children}
    </motion.div>
  );
};
