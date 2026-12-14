import type { HTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

type TMainProps = HTMLAttributes<HTMLElement> & {
  fixed?: boolean;
  fluid?: boolean;
};

// Contenido de cada página del panel (ancho máximo de 7xl en pantallas grandes).
export const Main = ({ fixed, fluid, className, ...props }: TMainProps) => (
  <main
    data-layout={fixed ? 'fixed' : 'auto'}
    className={cn(
      'px-4 py-6',
      fixed && 'flex grow flex-col overflow-hidden',
      !fluid && '@7xl/content:mx-auto @7xl/content:w-full @7xl/content:max-w-7xl',
      className,
    )}
    {...props}
  />
);
