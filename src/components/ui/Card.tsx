'use client';

import { ReactNode } from 'react';
import clsx from 'clsx';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export default function Card({ children, className }: CardProps) {
  return (
    <div
      className={clsx(
        // Glass effect com gradiente dinâmico
        'rounded-2xl p-5 shadow-soft border backdrop-blur-xl transition-all duration-300',
        // Fundo dinâmico conforme tema
        'bg-gradient-to-br from-white/70 to-brand-secondary/5 dark:from-brand-card/50 dark:to-brand-dark/70',
        // Bordas sutis diferentes para dark/light
        'border-black/20 dark:border-white/10',
        className
      )}
    >
      {children}
    </div>
  );
}
