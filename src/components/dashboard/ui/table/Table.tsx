import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type TTableProps = {
  children: ReactNode;
  className?: string;
};

// Tabla con el acabado de shadcn/ui: cifras tabulares, filas con hover y scroll horizontal en pantallas chicas.
export const Table = ({ children, className = '' }: TTableProps) => (
  <div className="relative w-full overflow-x-auto border-t">
    <table className={cn('w-full caption-bottom text-sm tabular-nums', className)}>{children}</table>
  </div>
);
