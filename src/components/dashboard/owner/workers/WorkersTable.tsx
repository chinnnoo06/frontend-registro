import { useNavigate } from 'react-router';
import { HiOutlineArrowPath, HiOutlineLink, HiOutlinePencilSquare, HiOutlineUserMinus } from 'react-icons/hi2';
import type { TWorker } from '@/types/worker';
import { ActionMenu } from '../../ui/ActionMenu';
import { StatusBadge } from '../../ui/StatusBadge';
import { Table } from '../../ui/table/Table';
import { TableCell } from '../../ui/table/TableCell';
import { TableHeaderCell } from '../../ui/table/TableHeaderCell';
import { TableRow } from '../../ui/table/TableRow';
import { WorkerIdentity } from '../../workers/WorkerIdentity';
import { WorkerTags } from '../../workers/WorkerTags';

type TWorkersTableProps = {
  workers: TWorker[];
  readOnly: boolean;
  onResetAccess: (worker: TWorker) => void;
  onDeactivate: (worker: TWorker) => void;
};

const MENU_ICON = 'size-4 lg:size-4.5';

// Lista de trabajadores: foto, nombre, número de empleado, puesto y si ya activó su cuenta.
export const WorkersTable = ({ workers, readOnly, onResetAccess, onDeactivate }: TWorkersTableProps) => {
  const navigate = useNavigate();

  return (
    <Table>
      <thead>
        <tr>
          <TableHeaderCell>Trabajador</TableHeaderCell>
          <TableHeaderCell>No. de empleado</TableHeaderCell>
          <TableHeaderCell>Puesto</TableHeaderCell>
          <TableHeaderCell>Cuenta</TableHeaderCell>
          <TableHeaderCell>Etiquetas</TableHeaderCell>
          <TableHeaderCell className="w-12"><span className="sr-only">Acciones</span></TableHeaderCell>
        </tr>
      </thead>
      <tbody>
        {workers.map((worker) => (
          <TableRow key={worker.id}>
            <TableCell>
              <WorkerIdentity name={worker.name} initials={worker.initials} detail={worker.phone} href={`/empresa/trabajadores/${worker.id}`} />
            </TableCell>
            <TableCell className="text-lead">{worker.employeeNumber}</TableCell>
            <TableCell>{worker.position}</TableCell>
            <TableCell>
              {worker.accountActivated ? <StatusBadge tone="active">Activada</StatusBadge> : <StatusBadge tone="muted">Sin activar</StatusBadge>}
            </TableCell>
            <TableCell>
              <WorkerTags worker={{ ...worker, accountActivated: true }} />
            </TableCell>
            <TableCell align="end">
              <ActionMenu
                label={`Acciones para ${worker.name}`}
                items={
                  worker.status === 'inactive'
                    ? [{ label: 'Reactivar', icon: <HiOutlineArrowPath className={MENU_ICON} />, disabled: readOnly }]
                    : [
                        { label: 'Editar datos', icon: <HiOutlinePencilSquare className={MENU_ICON} />, disabled: readOnly, onSelect: () => navigate(`/empresa/trabajadores/${worker.id}/editar`) },
                        { label: worker.accountActivated ? 'Restablecer acceso' : 'Copiar enlace de activación', icon: <HiOutlineLink className={MENU_ICON} />, disabled: readOnly, onSelect: () => onResetAccess(worker) },
                        { label: 'Dar de baja', icon: <HiOutlineUserMinus className={MENU_ICON} />, tone: 'danger', disabled: readOnly, onSelect: () => onDeactivate(worker) },
                      ]
                }
              />
            </TableCell>
          </TableRow>
        ))}
      </tbody>
    </Table>
  );
};
