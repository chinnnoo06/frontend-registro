import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { Separator } from '../ui/shadcn/separator';

type TContentSectionProps = {
  title: string;
  description: string;
  children: ReactNode;
  /** Ancho completo (plan); por defecto los formularios van a max-w-xl. */
  wide?: boolean;
};

// Sección de ajustes (ContentSection de la referencia): título, descripción, separador y contenido.
export const ContentSection = ({ title, description, children, wide = false }: TContentSectionProps) => (
  <div className="flex min-w-0 flex-1 flex-col">
    <div className="flex-none">
      <h3 className="text-lg font-medium">{title}</h3>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
    <Separator className="my-4 flex-none" />
    <div className="h-full w-full scroll-smooth pe-4 pb-12">
      <div className={cn('-mx-1 px-1.5', !wide && 'lg:max-w-xl')}>{children}</div>
    </div>
  </div>
);
