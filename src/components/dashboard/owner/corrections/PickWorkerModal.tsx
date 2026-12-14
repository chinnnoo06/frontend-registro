import { useNavigate } from 'react-router';
import { WORKERS } from '@/utils/data/workers';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { Modal } from '../../ui/Modal';
import { WorkerIdentity } from '../../workers/WorkerIdentity';

type TPickWorkerModalProps = {
  open: boolean;
  onClose: () => void;
};

// «Corregir un registro»: primero eliges al trabajador y te lleva a sus registros.
export const PickWorkerModal = ({ open, onClose }: TPickWorkerModalProps) => {
  const navigate = useNavigate();

  return (
    <Modal open={open} onClose={onClose} title="¿De quién es el registro?" description="Te llevamos a sus registros para corregir la marca." footer={<ActionButton variant="outline" onClick={onClose}>Cancelar</ActionButton>}>
      <ul className="-mx-5 max-h-80 overflow-y-auto">
        {WORKERS.filter((worker) => worker.status === 'active').map((worker) => (
          <li key={worker.id}>
            <button type="button" onClick={() => navigate(`/empresa/trabajadores/${worker.id}/registros`)} className="w-full cursor-pointer px-5 py-2.5 text-start transition-colors hover:bg-paper">
              <WorkerIdentity name={worker.name} initials={worker.initials} detail={worker.position} />
            </button>
          </li>
        ))}
      </ul>
    </Modal>
  );
};
