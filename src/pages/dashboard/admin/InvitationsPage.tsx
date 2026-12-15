import { useMemo, useState } from 'react';
import type { ColumnDef } from '@tanstack/react-table';
import { HiOutlinePlus } from 'react-icons/hi2';
import { toast } from 'sonner';
import { CreateInvitationModal } from '@/components/dashboard/admin/CreateInvitationModal';
import { INVITATION } from '@/components/dashboard/admin/companyLabels';
import { DataTableColumnHeader } from '@/components/dashboard/data-table/column-header';
import { DataTable } from '@/components/dashboard/data-table/DataTable';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { Button } from '@/components/dashboard/ui/shadcn/button';
import { StatusBadge } from '@/components/dashboard/ui/StatusBadge';
import { TableSkeleton } from '@/components/dashboard/ui/skeletons/TableSkeleton';
import { useDemoLoading } from '@/hooks/useDemoLoading';
import type { TInvitation } from '@/types/company';
import { INVITATIONS } from '@/utils/data/admin';

const filterIn = (row: { getValue: (id: string) => unknown }, id: string, value: string[]) => value.includes(String(row.getValue(id)));

// /admin/invitaciones
export const InvitationsPage = () => {
  const loading = useDemoLoading();
  const [creating, setCreating] = useState(false);

  const columns = useMemo<ColumnDef<TInvitation>[]>(
    () => [
      {
        accessorKey: 'note',
        header: ({ column }) => <DataTableColumnHeader column={column} title="Para quién" />,
        cell: ({ row }) => (
          <div className="leading-tight">
            <p className="font-medium">{row.original.note}</p>
            {row.original.usedBy && <p className="text-xs text-muted-foreground">La usó {row.original.usedBy}</p>}
          </div>
        ),
        enableHiding: false,
      },
      { accessorKey: 'createdAt', header: ({ column }) => <DataTableColumnHeader column={column} title="Creada" />, meta: { title: 'Creada', className: 'max-sm:hidden text-muted-foreground' } },
      { accessorKey: 'expiresAt', header: ({ column }) => <DataTableColumnHeader column={column} title="Vence" />, meta: { title: 'Vence' } },
      {
        id: 'status',
        accessorFn: (invitation) => INVITATION[invitation.status].label,
        header: ({ column }) => <DataTableColumnHeader column={column} title="Estado" />,
        cell: ({ row }) => <StatusBadge tone={INVITATION[row.original.status].tone}>{INVITATION[row.original.status].label}</StatusBadge>,
        filterFn: filterIn,
        meta: { title: 'Estado' },
      },
      {
        id: 'actions',
        cell: ({ row }) =>
          row.original.status === 'current' ? (
            <Button size="sm" variant="ghost" onClick={() => toast.success('Revocamos la invitación', { description: 'El enlace ya no sirve para registrarse.' })}>
              Revocar
            </Button>
          ) : null,
        meta: { className: 'text-end' },
      },
    ],
    [],
  );

  return (
    <>
      <PageHeader
        title="Invitaciones"
        description="Cada empresa se registra con un enlace de invitación. Genera uno y mándalo por WhatsApp o correo."
        actions={
          <Button onClick={() => setCreating(true)}>
            Generar invitación <HiOutlinePlus size={18} />
          </Button>
        }
      />
      <PageContent>
        {loading ? (
          <TableSkeleton />
        ) : (
        <DataTable
          data={INVITATIONS}
          columns={columns}
          searchKey="note"
          searchPlaceholder="Buscar invitación…"
          filters={[{ columnId: 'status', title: 'Estado', options: Object.values(INVITATION).map(({ label }) => ({ label, value: label })) }]}
          emptyText="No hay invitaciones con ese estado."
        />
        )}
      </PageContent>
      <CreateInvitationModal open={creating} onClose={() => setCreating(false)} />
    </>
  );
};
