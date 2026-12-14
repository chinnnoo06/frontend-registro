import { useState } from 'react';
import { NEW_INVITATION_LINK } from '@/utils/data/admin';
import { ActionButton } from '../ui/buttons/ActionButton';
import { CopyField } from '../ui/CopyField';
import { TextField } from '../ui/form/TextField';
import { Modal } from '../ui/Modal';

type TCreateInvitationModalProps = {
  open: boolean;
  onClose: () => void;
};

// Generar invitación: primero la nota «¿Para quién es?», después el enlace para copiar.
export const CreateInvitationModal = ({ open, onClose }: TCreateInvitationModalProps) => {
  const [created, setCreated] = useState(false);
  const close = () => {
    setCreated(false);
    onClose();
  };

  return created ? (
    <Modal open={open} onClose={close} title="Invitación lista" description="Mándale este enlace por WhatsApp o correo. Vence en 7 días y sirve una sola vez." footer={<ActionButton onClick={close}>Listo</ActionButton>}>
      <CopyField value={NEW_INVITATION_LINK} label="Enlace de invitación" />
    </Modal>
  ) : (
    <Modal
      open={open}
      onClose={close}
      title="Generar invitación"
      footer={
        <>
          <ActionButton variant="outline" onClick={close}>Cancelar</ActionButton>
          <ActionButton onClick={() => setCreated(true)}>Generar enlace</ActionButton>
        </>
      }
    >
      <TextField label="¿Para quién es?" autoComplete="off" placeholder="Ej. Panadería La Espiga · por WhatsApp" help="Solo la ves tú, para saber a quién se envió." />
    </Modal>
  );
};
