import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';
import { Separator } from '../ui/shadcn/separator';

type TContentSectionProps = {
  title: string;
  description: string;
  children: ReactNode;
  /** Ancho completo (tablas); por defecto los formularios van a max-w-xl. */
  wide?: boolean;
};

// Sección de una página de ajustes: título, descripción, separador y contenido.
export const ContentSection = ({ title, description, children, wide = false }: TContentSectionProps) => (
  <section className="flex flex-1 flex-col">
    <div className="flex-none">
      <h2 className="text-lg font-medium">{title}</h2>
      <p className="text-sm text-muted-foreground">{description}</p>
    </div>
    <Separator className="my-4 flex-none" />
    <div className={cn('-mx-1 px-1.5', !wide && 'lg:max-w-xl')}>{children}</div>
  </section>
);
