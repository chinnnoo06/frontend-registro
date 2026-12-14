import type { ReactNode } from 'react';

type TTableHeaderCellProps = {
  children?: ReactNode;
  align?: 'start' | 'end';
  className?: string;
};

const ALIGN = { start: 'text-start', end: 'text-end' } as const;

export const TableHeaderCell = ({ children, align = 'start', className = '' }: TTableHeaderCellProps) => (
  <th className={`border-b border-border bg-paper px-5 py-2.5 text-xs font-semibold whitespace-nowrap text-lead lg:text-xs ${ALIGN[align]} ${className}`}>
    {children}
  </th>
);
