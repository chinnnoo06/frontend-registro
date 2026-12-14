import type { ReactNode } from 'react';

type TTableRowProps = {
  children: ReactNode;
  className?: string;
};

// Fila con hover suave; la última fila no lleva línea inferior.
export const TableRow = ({ children, className = '' }: TTableRowProps) => (
  <tr className={`transition-colors hover:bg-paper/70 [&:last-child>td]:border-b-0 ${className}`}>{children}</tr>
);
