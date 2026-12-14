import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

type TTableHeaderCellProps = {
  children?: ReactNode;
  align?: 'start' | 'end';
  className?: string;
};

const ALIGN = { start: 'text-start', end: 'text-end' } as const;

export const TableHeaderCell = ({ children, align = 'start', className = '' }: TTableHeaderCellProps) => (
  <th className={cn('h-10 border-b px-4 align-middle font-medium whitespace-nowrap text-muted-foreground first:ps-6 last:pe-6', ALIGN[align], className)}>
    {children}
  </th>
);
