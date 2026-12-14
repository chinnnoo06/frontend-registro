import type { ColumnDef } from '@tanstack/react-table';
import { WEEKLY_CUT } from '@/utils/data/weeklyCut';
import { DataTableColumnHeader } from '../../data-table/column-header';
import { cn } from '@/utils/cn';
import { WorkerIdentity } from '../../workers/WorkerIdentity';

export type TWeeklyCutRow = (typeof WEEKLY_CUT)[number];

type TWeeklyCutColumnsOptions = {
  readOnly: boolean;
  wages: Record<string, string>;
  onWageChange: (id: string, value: string) => void;
};

const toMinutes = (value: string) => {
  const [hours, minutes] = value.split(':').map(Number);
  return hours * 60 + minutes;
};

const sortHours = (a: { getValue: (id: string) => unknown }, b: { getValue: (id: string) => unknown }, id: string) =>
  toMinutes(String(a.getValue(id))) - toMinutes(String(b.getValue(id)));

const hoursColumn = (key: 'ordinary' | 'double' | 'triple' | 'breaks', title: string): ColumnDef<TWeeklyCutRow> => ({
  accessorKey: key,
  header: ({ column }) => <DataTableColumnHeader column={column} title={title} className="justify-end" />,
  cell: ({ row }) => {
    const value = row.original[key];
    return <span className={cn('cifra block text-end', value === '0:00' ? 'text-muted-foreground' : key === 'ordinary' && 'font-semibold')}>{value}</span>;
  },
  sortingFn: sortHours,
  meta: { title, thClassName: 'text-end' },
});

// Columnas del corte semanal: horas por tipo, salario diario editable y pago estimado.
export const getWeeklyCutColumns = ({ readOnly, wages, onWageChange }: TWeeklyCutColumnsOptions): ColumnDef<TWeeklyCutRow>[] => [
  {
    accessorKey: 'name',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Trabajador" />,
    cell: ({ row }) => <WorkerIdentity name={row.original.name} initials={row.original.initials} href={`/empresa/trabajadores/${row.original.id}/semana`} />,
    enableHiding: false,
  },
  hoursColumn('ordinary', 'Ordinarias'),
  hoursColumn('double', 'Dobles'),
  hoursColumn('triple', 'Triples'),
  hoursColumn('breaks', 'Descansos'),
  {
    id: 'wage',
    header: 'Salario diario',
    cell: ({ row }) => {
      const wage = wages[row.original.id] ?? '';
      return (
        <label
          className={cn(
            'flex h-8 w-32 items-center gap-1 rounded-md border px-2 shadow-xs focus-within:ring-[3px] focus-within:ring-ring/50 dark:bg-input/30',
            wage ? 'border-input' : 'border-alert/60',
          )}
        >
          <span className="text-muted-foreground">$</span>
          <span className="sr-only">Salario diario de {row.original.name}</span>
          <input
            value={wage}
            onChange={(event) => onWageChange(row.original.id, event.target.value.replace(/[^\d.]/g, ''))}
            placeholder="Falta"
            inputMode="decimal"
            disabled={readOnly}
            className="cifra w-full min-w-0 bg-transparent text-sm outline-none placeholder:text-alert"
          />
        </label>
      );
    },
    enableSorting: false,
    meta: { title: 'Salario diario' },
  },
  {
    id: 'estimate',
    header: () => <span className="block text-end">Pago estimado</span>,
    cell: ({ row }) => {
      const wage = wages[row.original.id];
      return <span className={cn('cifra block text-end', wage && row.original.estimate ? 'font-semibold' : 'text-muted-foreground')}>{wage ? row.original.estimate || 'Al guardar' : '—'}</span>;
    },
    enableSorting: false,
    meta: { title: 'Pago estimado' },
  },
];
