import { toast } from 'sonner';
import type { TCorrection } from '@/types/correction';
import { ActionButton } from '../ui/buttons/ActionButton';
import { OptionCards } from '../ui/form/OptionCards';
import { TextField } from '../ui/form/TextField';
import { Modal } from '../ui/Modal';
import { PUNCH_TYPE } from '../punches/punchLabels';

type TApproveCorrectionModalProps = {
  correction: TCorrection | null;
  onClose: () => void;
};

// Aprobar una solicitud con la hora pedida u otra hora.
export const ApproveCorrectionModal = ({ correction, onClose }: TApproveCorrectionModalProps) => (
  <Modal
    open={Boolean(correction)}
    onClose={onClose}
    title="Aprobar la solicitud"
    description={correction && `${correction.workerName} pidió ${PUNCH_TYPE[correction.punchType].toLowerCase()} del ${correction.date} a las ${correction.requestedTime}.`}
    footer={
      <>
        <ActionButton variant="outline" onClick={onClose}>Cancelar</ActionButton>
        <ActionButton onClick={() => { toast.success('Aprobaste la corrección', { description: 'Ya se refleja en su registro y le avisamos.' }); onClose(); }}>Aprobar</ActionButton>
      </>
    }
  >
    <div className="space-y-5">
      <OptionCards
        legend="¿Con qué hora?"
        name="approveTime"
        options={[
          { value: 'requested', title: `La que pidió (${correction?.requestedTime ?? ''})` },
          { value: 'other', title: 'Otra hora' },
        ]}
      />
      <TextField label="Otra hora" type="time" help="Solo si elegiste «Otra hora». El trabajador podrá aceptarla o impugnarla." />
    </div>
  </Modal>
);
