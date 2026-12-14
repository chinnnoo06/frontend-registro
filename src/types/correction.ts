import type { TPunchType } from './punch';

// Correcciones: solicitudes del trabajador y cambios del patrón.

export type TCorrectionKind = 'change-time' | 'add-punch' | 'add-workday';

export type TCorrectionReason =
  | 'Olvidé marcar'
  | 'Sin señal o sin conexión'
  | 'Marqué por error'
  | 'Hora equivocada'
  | 'Cierre automático'
  | 'Otro';

/** Estados de la bandeja del dueño (los tres primeros son solicitudes; los demás, correcciones del patrón). */
export type TCorrectionStatus = 'pending' | 'approved' | 'rejected' | 'awaiting' | 'accepted' | 'disputed';

export type TCorrection = {
  id: string;
  workerName: string;
  workerInitials: string;
  origin: 'worker' | 'owner';
  kind: TCorrectionKind;
  punchType: TPunchType;
  date: string;
  originalTime?: string;
  requestedTime: string;
  /** Para «agregar jornada completa». */
  requestedExit?: string;
  reason: TCorrectionReason;
  note?: string;
  status: TCorrectionStatus;
  sentAt: string;
  answer?: string;
};
