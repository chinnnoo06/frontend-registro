import type { ReactNode } from 'react';

// Todo título del dashboard usa este componente: h1 = título de la página, h2 = título de una sección o card.
// Plantilla base: el diseño final se define aquí, en un solo lugar. Sin animaciones (el dashboard no las usa).
// Los títulos son lo único que puede tener más de dos tamaños por breakpoint.

type TSectionTitleProps = {
  children: ReactNode;
  as?: 'h1' | 'h2' | 'h3';
  size?: 'hero' | 'page' | 'section' | 'card';
  className?: string;
};

const SIZE = {
  hero: 'text-[2rem] font-bold tracking-[-0.01em] sm:text-[2.25rem] lg:text-[2.25rem]',
  page: 'text-[1.75rem] font-bold tracking-[-0.01em] md:text-[2rem] lg:text-[2rem]',
  section: 'text-lg font-semibold lg:text-xl',
  card: 'text-base font-semibold lg:text-[1.0625rem]',
} as const;

export const SectionTitle = ({ children, as: Heading = 'h1', size = 'page', className = '' }: TSectionTitleProps) => (
  <Heading className={`${SIZE[size]} leading-tight text-ink ${className}`}>
    {children}
  </Heading>
);
