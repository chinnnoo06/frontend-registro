import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { FADE_UP } from '@/utils/motion/variants';

type TPageContentProps = {
  children: ReactNode;
  className?: string;
};

// Cuerpo de cada página (mismo ancho y márgenes que Main de la referencia).
export const PageContent = ({ children, className = '' }: TPageContentProps) => (
  <div id="content" className={cn(FADE_UP, 'space-y-4 px-4 py-6 @7xl/content:mx-auto @7xl/content:w-full @7xl/content:max-w-7xl', className)}>
    {children}
  </div>
);
