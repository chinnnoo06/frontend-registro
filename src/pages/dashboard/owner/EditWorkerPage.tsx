import { useLocation, useParams } from 'react-router';
import { WORKERS } from '@/utils/data/workers';
import { NotFoundPage } from '../NotFoundPage';
import { WorkerDetailPage } from './WorkerDetailPage';
import { WorkersPage } from './WorkersPage';

// /empresa/trabajadores/:workerId/editar — el diálogo de edición sobre la pantalla de donde viniste
// (la lista o el detalle del trabajador; si se entra directo por la URL, sobre el detalle).
export const EditWorkerPage = () => {
  const { workerId } = useParams();
  const { state } = useLocation();
  const worker = WORKERS.find((item) => item.id === workerId);

  if (!worker) return <NotFoundPage embedded />;

  if ((state as { from?: string } | null)?.from === 'list') return <WorkersPage dialog={{ mode: 'edit', worker }} />;

  return <WorkerDetailPage editing />;
};
