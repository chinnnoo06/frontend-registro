import { toast } from 'sonner';
import { ActionButton } from '../ui/buttons/ActionButton';
import { TextAreaField } from '../ui/form/TextAreaField';
import { Modal } from '../ui/Modal';
import { Notice } from '../ui/Notice';

type TDisputeCorrectionModalProps = {
  open: boolean;
  onClose: () => void;
};

// El trabajador impugna una corrección del patrón.
export const DisputeCorrectionModal = ({ open, onClose }: TDisputeCorrectionModalProps) => (
  <Modal
    open={open}
    onClose={onClose}
    title="Impugnar la corrección"
    footer={
      <>
        <ActionButton variant="outline" size="lg" onClick={onClose}>Cancelar</ActionButton>
        <ActionButton variant="danger" size="lg" onClick={() => { toast.success("Enviamos tu impugnación", { description: "Tu empresa la verá en su bandeja." }); onClose(); }}>Impugnar</ActionButton>
      </>
    }
  >
    <div className="space-y-5">
      <Notice title="La marca quedará en desacuerdo para siempre">Tu patrón y tú verán que no estás de acuerdo con este cambio.</Notice>
      <TextAreaField label="Comentario" optional placeholder="Cuéntale a tu patrón por qué no estás de acuerdo" />
    </div>
  </Modal>
);
