import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type TTableCellProps = {
  children?: ReactNode;
  align?: 'start' | 'end' | 'center';
  colSpan?: number;
  wrap?: boolean;
  className?: string;
};

const ALIGN = { start: 'text-start', end: 'text-end', center: 'text-center' } as const;

export const TableCell = ({ children, align = 'start', colSpan, wrap = false, className = '' }: TTableCellProps) => (
  <td colSpan={colSpan} className={cn('border-b px-4 py-2.5 align-middle first:ps-6 last:pe-6', wrap ? 'whitespace-normal' : 'whitespace-nowrap', ALIGN[align], className)}>
    {children}
  </td>
);
