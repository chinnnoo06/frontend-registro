import { useState } from 'react';
import { HiOutlinePlus } from 'react-icons/hi2';
import { CreateInvitationModal } from '@/components/dashboard/admin/CreateInvitationModal';
import { INVITATION } from '@/components/dashboard/admin/companyLabels';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { BUTTON_ICON } from '@/components/dashboard/ui/buttons/styles';
import { Card } from '@/components/dashboard/ui/Card';
import { StatusBadge } from '@/components/dashboard/ui/StatusBadge';
import { Table } from '@/components/dashboard/ui/table/Table';
import { TableCell } from '@/components/dashboard/ui/table/TableCell';
import { TableHeaderCell } from '@/components/dashboard/ui/table/TableHeaderCell';
import { TableRow } from '@/components/dashboard/ui/table/TableRow';
import { INVITATIONS } from '@/utils/data/admin';

// /admin/invitaciones
export const InvitationsPage = () => {
  const [creating, setCreating] = useState(false);

  return (
    <>
      <PageHeader
        title="Invitaciones"
        description="Cada empresa se registra con un enlace de invitación."
        actions={<ActionButton onClick={() => setCreating(true)}><HiOutlinePlus className={BUTTON_ICON} aria-hidden /> Generar invitación</ActionButton>}
      />
      <PageContent>
        <Card flush>
          <Table>
            <thead>
              <tr>
                <TableHeaderCell>Para quién</TableHeaderCell>
                <TableHeaderCell>Creada</TableHeaderCell>
                <TableHeaderCell>Vence</TableHeaderCell>
                <TableHeaderCell>Estado</TableHeaderCell>
                <TableHeaderCell align="end"><span className="sr-only">Acciones</span></TableHeaderCell>
              </tr>
            </thead>
            <tbody>
              {INVITATIONS.map((invitation) => (
                <TableRow key={invitation.id}>
                  <TableCell>
                    <p className="font-semibold text-ink">{invitation.note}</p>
                    {invitation.usedBy && <p className="text-xs text-lead lg:text-xs">La usó {invitation.usedBy}</p>}
                  </TableCell>
                  <TableCell className="text-lead">{invitation.createdAt}</TableCell>
                  <TableCell>{invitation.expiresAt}</TableCell>
                  <TableCell><StatusBadge tone={INVITATION[invitation.status].tone}>{INVITATION[invitation.status].label}</StatusBadge></TableCell>
                  <TableCell align="end">
                    {invitation.status === 'current' && <ActionButton size="sm" variant="ghost">Revocar</ActionButton>}
                  </TableCell>
                </TableRow>
              ))}
            </tbody>
          </Table>
        </Card>
      </PageContent>
      <CreateInvitationModal open={creating} onClose={() => setCreating(false)} />
    </>
  );
};
