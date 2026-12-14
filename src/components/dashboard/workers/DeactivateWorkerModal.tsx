import { toast } from 'sonner';
import type { TWorker } from '@/types/worker';
import { ActionButton } from '../ui/buttons/ActionButton';
import { TextField } from '../ui/form/TextField';
import { Modal } from '../ui/Modal';

type TDeactivateWorkerModalProps = {
  worker: TWorker | null;
  onClose: () => void;
};

// Dar de baja: pide la fecha de baja. El historial se conserva.
export const DeactivateWorkerModal = ({ worker, onClose }: TDeactivateWorkerModalProps) => (
  <Modal
    open={Boolean(worker)}
    onClose={onClose}
    title={`Dar de baja a ${worker?.name ?? ''}`}
    description="Ya no podrá marcar, pero todo su historial se conserva. Puedes reactivarlo cuando quieras."
    footer={
      <>
        <ActionButton variant="outline" onClick={onClose}>Cancelar</ActionButton>
        <ActionButton
          variant="danger"
          onClick={() => {
            toast.success(`Diste de baja a ${worker?.name}`, { description: 'Su historial se conserva.' });
            onClose();
          }}
        >
          Dar de baja
        </ActionButton>
      </>
    }
  >
    <TextField label="Fecha de baja" type="date" defaultValue="2027-01-11" />
  </Modal>
);
