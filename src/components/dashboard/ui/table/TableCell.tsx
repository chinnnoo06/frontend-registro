import type { ReactNode } from 'react';

type TTableCellProps = {
  children?: ReactNode;
  align?: 'start' | 'end' | 'center';
  colSpan?: number;
  wrap?: boolean;
  className?: string;
};

const ALIGN = { start: 'text-start', end: 'text-end', center: 'text-center' } as const;

export const TableCell = ({ children, align = 'start', colSpan, wrap = false, className = '' }: TTableCellProps) => (
  <td colSpan={colSpan} className={`border-b border-border px-5 py-2.5 align-middle ${wrap ? 'whitespace-normal' : 'whitespace-nowrap'} ${ALIGN[align]} ${className}`}>
    {children}
  </td>
);
