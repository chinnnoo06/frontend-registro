import { NEW_WORKER_LINK } from '@/utils/data/workers';
import { ActionButton } from '../ui/buttons/ActionButton';
import { LinkButton } from '../ui/buttons/LinkButton';
import { CopyField } from '../ui/CopyField';
import { Modal } from '../ui/Modal';
import { Notice } from '../ui/Notice';

type TActivationLinkModalProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  workerName: string;
  /** Avisos del horario base, si los hay (p. ej. jornada nocturna de más de 7 h). */
  scheduleWarnings?: string[];
};

// Al dar de alta o restablecer el acceso: enlace de activación para copiar y mandar por WhatsApp.
export const ActivationLinkModal = ({ open, onClose, title, workerName, scheduleWarnings = [] }: TActivationLinkModalProps) => (
  <Modal
    open={open}
    onClose={onClose}
    title={title}
    description={`Mándale este enlace a ${workerName} por WhatsApp. Con él define su contraseña y acepta el aviso de privacidad. Sirve una sola vez y vence en 72 horas.`}
    footer={
      <>
        <ActionButton variant="outline" onClick={onClose}>Listo</ActionButton>
        <LinkButton href={`https://wa.me/?text=${encodeURIComponent(`Hola, activa tu cuenta de Jormenda aquí: ${NEW_WORKER_LINK}`)}`}>Mandar por WhatsApp</LinkButton>
      </>
    }
  >
    <div className="space-y-5">
      <CopyField value={NEW_WORKER_LINK} label="Enlace de activación" />
      {scheduleWarnings.map((warning) => (
        <Notice key={warning} title="Aviso sobre su horario">{warning}</Notice>
      ))}
    </div>
  </Modal>
);
