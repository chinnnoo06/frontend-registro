import type { ColumnDef } from '@tanstack/react-table';
import type { TAuditEntry } from '@/types/auditLog';
import { DataTable } from '../data-table/DataTable';
import { DataTableColumnHeader } from '../data-table/column-header';

const filterIn = (row: { getValue: (id: string) => unknown }, id: string, value: string[]) => value.includes(String(row.getValue(id)));

const COLUMNS: ColumnDef<TAuditEntry>[] = [
  {
    accessorKey: 'when',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Fecha" />,
    cell: ({ row }) => <span className="cifra whitespace-nowrap text-muted-foreground">{row.original.when}</span>,
    enableSorting: false,
    meta: { title: 'Fecha', className: 'w-36' },
  },
  {
    accessorKey: 'who',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Quién" />,
    cell: ({ row }) => <span className="font-medium whitespace-nowrap">{row.original.who}</span>,
    filterFn: filterIn,
    meta: { title: 'Quién' },
  },
  {
    accessorKey: 'action',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Acción" />,
    filterFn: filterIn,
    meta: { title: 'Acción' },
  },
  {
    id: 'detail',
    accessorFn: (entry) => `${entry.detail} ${entry.who} ${entry.action}`,
    header: 'Detalle',
    cell: ({ row }) => {
      const { detail, before, after } = row.original;
      return (
        <div className="min-w-64 whitespace-normal">
          <p className="text-muted-foreground">{detail}</p>
          {(before || after) && (
            <p className="cifra mt-1.5 inline-flex items-center gap-2 rounded-md bg-muted px-2 py-0.5 text-xs">
              {before && <span className="text-muted-foreground line-through">{before}</span>}
              {before && <span className="text-muted-foreground" aria-hidden>→</span>}
              <span className="font-semibold">{after}</span>
            </p>
          )}
        </div>
      );
    },
    enableSorting: false,
    meta: { title: 'Detalle' },
  },
];

const optionsFor = (entries: TAuditEntry[], key: 'who' | 'action') =>
  [...new Set(entries.map((entry) => entry[key]))].map((value) => ({ label: value, value }));

type TAuditLogTableProps = {
  entries: TAuditEntry[];
};

// Bitácora como tabla de la referencia: buscar, filtrar por quién y acción, y «Cargar más».
export const AuditLogTable = ({ entries }: TAuditLogTableProps) => (
  <DataTable
    data={entries}
    columns={COLUMNS}
    searchKey="detail"
    searchPlaceholder="Buscar en la bitácora…"
    filters={[
      { columnId: 'who', title: 'Quién', options: optionsFor(entries, 'who') },
      { columnId: 'action', title: 'Acción', options: optionsFor(entries, 'action') },
    ]}
    emptyText="No hay movimientos con estos filtros."
  />
);
