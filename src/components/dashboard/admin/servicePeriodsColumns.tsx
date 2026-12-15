import type { ColumnDef } from '@tanstack/react-table';
import { HiOutlineEllipsisHorizontal, HiOutlinePencil } from 'react-icons/hi2';
import type { TServicePeriod } from '@/types/company';
import { cn } from '@/utils/cn';
import { DataTableColumnHeader } from '../data-table/column-header';
import { Badge } from '../ui/shadcn/badge';
import { Button } from '../ui/shadcn/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '../ui/shadcn/dropdown-menu';

const filterIn = (row: { getValue: (id: string) => unknown }, id: string, value: string[]) => value.includes(String(row.getValue(id)));

const STATUS_VARIANT = { Vigente: 'default', Concluido: 'secondary', Anulado: 'outline' } as const;

// Periodos de servicio de una empresa (admin): los anulados van tachados; la nota se edita desde el menú.
export const getServicePeriodsColumns = (onEditNote: (period: TServicePeriod) => void): ColumnDef<TServicePeriod>[] => [
  {
    id: 'range',
    accessorFn: (period) => `${period.start} – ${period.end}`,
    header: 'Periodo',
    cell: ({ row }) => <span className={cn('cifra whitespace-nowrap', row.original.status === 'Anulado' && 'text-muted-foreground line-through')}>{row.getValue('range')}</span>,
    enableHiding: false,
  },
  {
    accessorKey: 'plan',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Plan" />,
    filterFn: filterIn,
    meta: { title: 'Plan' },
  },
  {
    accessorKey: 'kind',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Movimiento" />,
    cell: ({ row }) => `${row.original.kind} · ${row.original.months} ${row.original.months === 1 ? 'mes' : 'meses'}`,
    filterFn: filterIn,
    meta: { title: 'Movimiento' },
  },
  {
    accessorKey: 'amount',
    header: () => <span className="block text-end">Monto</span>,
    cell: ({ row }) => <span className="cifra block text-end">{row.original.amount}</span>,
    meta: { title: 'Monto' },
  },
  {
    accessorKey: 'status',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Estado" />,
    cell: ({ row }) => <Badge variant={STATUS_VARIANT[row.original.status]}>{row.original.status}</Badge>,
    filterFn: filterIn,
    meta: { title: 'Estado' },
  },
  {
    accessorKey: 'note',
    header: 'Nota',
    cell: ({ row }) => <span className="block min-w-48 whitespace-normal text-muted-foreground">{row.original.note ?? '—'}</span>,
    meta: { title: 'Nota' },
  },
  {
    id: 'actions',
    cell: ({ row }) => (
      <DropdownMenu modal={false}>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" className="flex h-8 w-8 p-0 data-[state=open]:bg-muted">
            <HiOutlineEllipsisHorizontal className="h-4 w-4" />
            <span className="sr-only">Abrir menú</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuItem onClick={() => onEditNote(row.original)}>
            Editar la nota
            <HiOutlinePencil className="ms-auto" size={16} />
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
  },
];
