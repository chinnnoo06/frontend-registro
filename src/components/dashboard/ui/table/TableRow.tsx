import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type TTableRowProps = {
  children: ReactNode;
  className?: string;
};

// Fila con hover suave; la última fila no lleva línea inferior.
export const TableRow = ({ children, className = '' }: TTableRowProps) => (
  <tr className={cn('transition-colors hover:bg-muted/50 [&:last-child>td]:border-b-0', className)}>{children}</tr>
);
