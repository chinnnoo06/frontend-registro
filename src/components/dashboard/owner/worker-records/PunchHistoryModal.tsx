import { ActionButton } from '../../ui/buttons/ActionButton';
import { Modal } from '../../ui/Modal';
import { AuditLogList } from '../../audit-log/AuditLogList';

type TPunchHistoryModalProps = {
  open: boolean;
  onClose: () => void;
};

const HISTORY = [
  { id: 'h2', when: '8 ene · 19:02', who: 'Héctor Arriaga (trabajador)', action: 'Impugnó la corrección', detail: '«Me quedé a descargar hasta las 14:00.» La marca queda en desacuerdo.' },
  { id: 'h1', when: '8 ene · 18:20', who: 'Laura Hernández (dueña)', action: 'Corrigió la hora', detail: 'Motivo: hora equivocada. «La unidad se entregó a las 13:30.»', before: '14:00', after: '13:30' },
  { id: 'h0', when: '8 ene · 14:00', who: 'Héctor Arriaga (trabajador)', action: 'Marcó salida', detail: 'Desde su celular.', after: '14:00' },
];

// Historial de correcciones de una marca.
export const PunchHistoryModal = ({ open, onClose }: TPunchHistoryModalProps) => (
  <Modal open={open} onClose={onClose} size="lg" title="Historial de la marca" description="Salida del viernes 8 de enero" footer={<ActionButton variant="outline" onClick={onClose}>Cerrar</ActionButton>}>
    <div className="-m-5">
      <AuditLogList entries={HISTORY} />
    </div>
  </Modal>
);
