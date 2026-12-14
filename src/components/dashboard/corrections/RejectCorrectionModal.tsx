import { toast } from 'sonner';
import type { TCorrection } from '@/types/correction';
import { ActionButton } from '../ui/buttons/ActionButton';
import { TextAreaField } from '../ui/form/TextAreaField';
import { Modal } from '../ui/Modal';
import { PUNCH_TYPE } from '../punches/punchLabels';

type TRejectCorrectionModalProps = {
  correction: TCorrection | null;
  onClose: () => void;
};

// Rechazar una solicitud: el motivo es obligatorio y lo ve el trabajador tal cual.
export const RejectCorrectionModal = ({ correction, onClose }: TRejectCorrectionModalProps) => (
  <Modal
    open={Boolean(correction)}
    onClose={onClose}
    title="Rechazar la solicitud"
    description={correction && `${correction.workerName} pidió ${PUNCH_TYPE[correction.punchType].toLowerCase()} del ${correction.date} a las ${correction.requestedTime}.`}
    footer={
      <>
        <ActionButton variant="outline" onClick={onClose}>Cancelar</ActionButton>
        <ActionButton variant="danger" onClick={() => { toast.success("Rechazaste la solicitud", { description: "Le avisamos al trabajador con tu motivo." }); onClose(); }}>Rechazar solicitud</ActionButton>
      </>
    }
  >
    <TextAreaField label="Motivo" placeholder="Ej. Llegaste en la segunda unidad, a las 07:40." help="Obligatorio. Se lo mostramos al trabajador tal cual." />
  </Modal>
);
