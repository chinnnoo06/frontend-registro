import type { ColumnDef } from '@tanstack/react-table';
import { Link } from 'react-router';
import { HiOutlineBookOpen, HiOutlineEye } from 'react-icons/hi2';
import type { TAdminCompany } from '@/types/company';
import { DataTableColumnHeader } from '../data-table/column-header';
import { ActionMenu } from '../ui/ActionMenu';
import { CompanyStatusBadges } from './CompanyStatusBadges';
import { SERVICE, VALIDATION } from './companyLabels';

const filterIn = (row: { getValue: (id: string) => unknown }, id: string, value: string[]) => value.includes(String(row.getValue(id)));

/** Validación o, si está aprobada, estado del servicio (un solo estado visible por empresa). */
export const companyStatusLabel = (company: TAdminCompany) =>
  company.validation !== 'approved' || !company.service ? VALIDATION[company.validation].label : SERVICE[company.service].label;

// Columnas de la lista de empresas del admin.
export const getCompaniesColumns = (navigate: (url: string) => void): ColumnDef<TAdminCompany>[] => [
  {
    accessorKey: 'legalName',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Razón social" />,
    cell: ({ row }) => (
      <div className="leading-tight">
        <Link to={`/admin/empresas/${row.original.id}`} className="block font-medium underline-offset-4 hover:underline">{row.original.legalName}</Link>
        <span className="text-xs text-muted-foreground">{row.original.tradeName} · {row.original.state}</span>
      </div>
    ),
    enableHiding: false,
  },
  {
    accessorKey: 'rfc',
    header: ({ column }) => <DataTableColumnHeader column={column} title="RFC" />,
    cell: ({ row }) => <span className="font-mono text-xs text-muted-foreground">{row.original.rfc}</span>,
    meta: { title: 'RFC', className: 'max-md:hidden' },
  },
  {
    id: 'status',
    accessorFn: companyStatusLabel,
    header: ({ column }) => <DataTableColumnHeader column={column} title="Estado" />,
    cell: ({ row }) => <CompanyStatusBadges company={row.original} />,
    filterFn: filterIn,
    meta: { title: 'Estado' },
  },
  {
    id: 'expiresAt',
    accessorFn: (company) => company.expiresAt ?? '—',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Vence" />,
    meta: { title: 'Vencimiento', className: 'max-sm:hidden' },
  },
  {
    accessorKey: 'activeWorkers',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Trabajadores" />,
    cell: ({ row }) => <span className="cifra">{row.original.activeWorkers}</span>,
    meta: { title: 'Trabajadores', className: 'max-lg:hidden' },
  },
  {
    accessorKey: 'createdAt',
    header: ({ column }) => <DataTableColumnHeader column={column} title="Alta" />,
    cell: ({ row }) => <span className="text-muted-foreground">{row.original.createdAt}</span>,
    meta: { title: 'Alta', className: 'max-lg:hidden' },
  },
  {
    id: 'actions',
    cell: ({ row }) => (
      <ActionMenu
        label={`Acciones para ${row.original.legalName}`}
        items={[
          { label: 'Ver detalle', icon: <HiOutlineEye />, onSelect: () => navigate(`/admin/empresas/${row.original.id}`) },
          { label: 'Ver bitácora', icon: <HiOutlineBookOpen />, onSelect: () => navigate(`/admin/empresas/${row.original.id}/bitacora`) },
        ]}
      />
    ),
    meta: { className: 'w-12 text-end' },
  },
];
