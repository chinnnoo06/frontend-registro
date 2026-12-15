import type { ColumnDef } from '@tanstack/react-table';
import { HiOutlineArrowUturnLeft, HiOutlineLink, HiOutlinePencilSquare, HiOutlineUserMinus } from 'react-icons/hi2';
import type { TWorker } from '@/types/worker';
import { DataTableColumnHeader } from '../../data-table/column-header';
import { ActionMenu } from '../../ui/ActionMenu';
import { Checkbox } from '../../ui/shadcn/checkbox';
import { StatusBadge } from '../../ui/StatusBadge';
import { WorkerIdentity } from '../../workers/WorkerIdentity';
import { CONDITION } from '../../workers/workerLabels';

type TWorkerActions = {
  readOnly: boolean;
  onEdit: (worker: TWorker) => void;
  onResetAccess: (worker: TWorker) => void;
  onDeactivate: (worker: TWorker) => void;
  onReactivate: (worker: TWorker) => void;
};

const filterIn = (row: { getValue: (id: string) => unknown }, id: string, value: string[]) => value.includes(String(row.getValue(id)));

// Columnas de la tabla de trabajadores (como la tabla de usuarios de la referencia).
export const getWorkersColumns = ({ readOnly, onEdit, onResetAccess, onDeactivate, onReactivate }: TWorkerActions): ColumnDef<TWorker>[] => [
  {
    id: 'select',
    header: ({ table }) => (
      <Checkbox
        checked={table.getIsAllPageRowsSelected() || (table.getIsSomePageRowsSelected() && 'indeterminate')}
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Elegir todos"
        className="translate-y-0.5"
      />
    ),
    cell: ({ row }) => (
      <Checkbox checked={row.getIsSelected()} onCheckedChange={(value) => row.toggleSelected(!!value)} aria-label="Elegir trabajador" className="translate-y-0.5" />
    ),
    meta: { className: 'w-10' },
    enableSorting: false,
    enableHiding: false,
  },
  {
    accessorKey: 'name',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Trabajador" />,
    cell: ({ row }) => <WorkerIdentity name={row.original.name} initials={row.original.initials} detail={row.original.phone} href={`/empresa/trabajadores/${row.original.id}`} />,
    enableHiding: false,
  },
  {
    accessorKey: 'employeeNumber',
    header: ({ column }) => <DataTableColumnHeader column={column} title="No. empleado" />,
    cell: ({ row }) => <span className="cifra text-muted-foreground">{row.original.employeeNumber}</span>,
    meta: { title: 'No. empleado', className: 'max-md:hidden' },
  },
  {
    accessorKey: 'position',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Puesto" />,
    meta: { title: 'Puesto', className: 'max-lg:hidden' },
  },
  {
    id: 'status',
    accessorFn: (worker) => (worker.status === 'active' ? 'Activo' : 'De baja'),
    header: ({ column }) => <DataTableColumnHeader column={column} title="Estado" />,
    cell: ({ row }) => (row.original.status === 'active' ? <StatusBadge tone="active">Activo</StatusBadge> : <StatusBadge tone="muted">De baja</StatusBadge>),
    filterFn: filterIn,
    meta: { title: 'Estado' },
  },
  {
    id: 'account',
    accessorFn: (worker) => (worker.accountActivated ? 'Activada' : 'Sin activar'),
    header: ({ column }) => <DataTableColumnHeader column={column} title="Cuenta" />,
    cell: ({ row }) => (row.original.accountActivated ? <StatusBadge tone="neutral">Activada</StatusBadge> : <StatusBadge tone="alert">Sin activar</StatusBadge>),
    filterFn: filterIn,
    meta: { title: 'Cuenta', className: 'max-sm:hidden' },
  },
  {
    id: 'tags',
    accessorFn: (worker) => [worker.age < 18 ? 'Menor de edad' : '', worker.condition ? CONDITION[worker.condition] : ''].filter(Boolean).join(', '),
    header: 'Etiquetas',
    cell: ({ row }) => (
      <div className="flex flex-wrap gap-1">
        {row.original.age < 18 && <StatusBadge tone="alert">Menor de edad</StatusBadge>}
        {row.original.condition && <StatusBadge tone="primary">{CONDITION[row.original.condition]}</StatusBadge>}
      </div>
    ),
    enableSorting: false,
    meta: { title: 'Etiquetas', className: 'max-xl:hidden' },
  },
  {
    id: 'actions',
    cell: ({ row }) => {
      const worker = row.original;
      return (
        <ActionMenu
          label={`Acciones para ${worker.name}`}
          items={
            worker.status === 'inactive'
              ? [{ label: 'Reactivar', icon: <HiOutlineArrowUturnLeft />, disabled: readOnly, onSelect: () => onReactivate(worker) }]
              : [
                  { label: 'Editar datos', icon: <HiOutlinePencilSquare />, disabled: readOnly, onSelect: () => onEdit(worker) },
                  { label: worker.accountActivated ? 'Restablecer acceso' : 'Enlace de activación', icon: <HiOutlineLink />, disabled: readOnly, onSelect: () => onResetAccess(worker) },
                  { label: 'Dar de baja', icon: <HiOutlineUserMinus />, tone: 'danger', disabled: readOnly, onSelect: () => onDeactivate(worker) },
                ]
          }
        />
      );
    },
    meta: { className: 'w-12 text-end' },
  },
];
