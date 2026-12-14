import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

// Todo título del dashboard usa este componente: h1 = título de la página, h2 = título de una sección o card.
// Mismo acabado que la referencia (shadcn-admin) con la tipografía del manual (Fira Sans).

type TSectionTitleProps = {
  children: ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  size?: 'hero' | 'page' | 'section' | 'card';
  className?: string;
};

const SIZE = {
  hero: 'text-3xl font-bold tracking-tight',
  page: 'text-2xl font-bold tracking-tight',
  section: 'text-lg font-semibold',
  card: 'leading-none font-semibold',
} as const;

export const SectionTitle = ({ children, as: Heading = 'h1', size = 'page', className = '' }: TSectionTitleProps) => (
  <Heading className={cn(SIZE[size], className)}>{children}</Heading>
);
