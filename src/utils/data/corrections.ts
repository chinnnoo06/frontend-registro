import type { TCorrection } from '@/types/correction';

// Bandeja de correcciones del dueño y «Mis correcciones» del trabajador.

export const CORRECTIONS: TCorrection[] = [
  { id: 's1', workerName: 'Carlos Villanueva', workerInitials: 'CV', origin: 'worker', kind: 'add-punch', punchType: 'exit', date: 'Vie 8 ene', requestedTime: '15:10', reason: 'Olvidé marcar', note: 'Se me acabó la pila al llegar al patio.', status: 'pending', sentAt: 'Hace 2 h' },
  { id: 's2', workerName: 'Martha Gómez Ruiz', workerInitials: 'MG', origin: 'worker', kind: 'change-time', punchType: 'entry', date: 'Jue 7 ene', originalTime: '08:31', requestedTime: '08:02', reason: 'Sin señal o sin conexión', note: 'Llegué a las 8, en el patio no había señal.', status: 'pending', sentAt: 'Ayer' },
  { id: 's3', workerName: 'Javier Quintero', workerInitials: 'JQ', origin: 'worker', kind: 'add-workday', punchType: 'entry', date: 'Mié 6 ene', requestedTime: '07:00', requestedExit: '15:05', reason: 'Olvidé marcar', status: 'pending', sentAt: 'Ayer' },
  { id: 's4', workerName: 'Rosa María León', workerInitials: 'RL', origin: 'worker', kind: 'change-time', punchType: 'exit', date: 'Mar 5 ene', originalTime: '16:02', requestedTime: '16:30', reason: 'Otro', note: 'Me quedé a cerrar inventario.', status: 'approved', sentAt: '6 ene' },
  { id: 's5', workerName: 'Diego Castañeda', workerInitials: 'DC', origin: 'worker', kind: 'change-time', punchType: 'entry', date: 'Lun 4 ene', originalTime: '07:40', requestedTime: '06:55', reason: 'Hora equivocada', status: 'rejected', sentAt: '5 ene', answer: 'Llegaste en la segunda unidad, a las 07:40.' },
  { id: 'o1', workerName: 'Fernando Ibarra', workerInitials: 'FI', origin: 'owner', kind: 'change-time', punchType: 'exit', date: 'Dom 10 ene', originalTime: '06:40', requestedTime: '05:10', reason: 'Cierre automático', note: 'Entregó la unidad a las 5:10, según la bitácora de ruta.', status: 'awaiting', sentAt: 'Hoy, 09:15' },
  { id: 'o2', workerName: 'Rosa María León', workerInitials: 'RL', origin: 'owner', kind: 'change-time', punchType: 'break-end', date: 'Jue 7 ene', originalTime: '14:20', requestedTime: '13:50', reason: 'Hora equivocada', status: 'accepted', sentAt: '8 ene' },
  { id: 'o3', workerName: 'Héctor Arriaga', workerInitials: 'HA', origin: 'owner', kind: 'change-time', punchType: 'exit', date: 'Vie 8 ene', originalTime: '14:00', requestedTime: '13:30', reason: 'Hora equivocada', note: 'La unidad se entregó a las 13:30.', status: 'disputed', sentAt: '8 ene', answer: 'Me quedé a descargar hasta las 14:00.' },
];

/** Lo que ve Héctor en «Mis correcciones». */
export const MY_REQUESTS: TCorrection[] = [
  { id: 'm1', workerName: 'Héctor Arriaga', workerInitials: 'HA', origin: 'worker', kind: 'change-time', punchType: 'entry', date: 'Mié 6 ene', originalTime: '06:12', requestedTime: '06:00', reason: 'Sin señal o sin conexión', status: 'approved', sentAt: '6 ene' },
  { id: 'm2', workerName: 'Héctor Arriaga', workerInitials: 'HA', origin: 'worker', kind: 'change-time', punchType: 'exit', date: 'Mar 5 ene', originalTime: '15:00', requestedTime: '14:05', reason: 'Cierre automático', status: 'pending', sentAt: 'Ayer' },
  { id: 'm3', workerName: 'Héctor Arriaga', workerInitials: 'HA', origin: 'worker', kind: 'add-punch', punchType: 'break-start', date: 'Lun 4 ene', requestedTime: '10:00', reason: 'Olvidé marcar', status: 'rejected', sentAt: '4 ene', answer: 'Ese día no hubo pausa: la ruta fue directa.' },
];

export const OWNER_CHANGES_FOR_WORKER: TCorrection[] = [
  { id: 'w1', workerName: 'Héctor Arriaga', workerInitials: 'HA', origin: 'owner', kind: 'change-time', punchType: 'break-end', date: 'Jue 7 ene', originalTime: '11:50', requestedTime: '11:40', reason: 'Hora equivocada', note: 'Regresaste a las 11:40, según el GPS de la unidad.', status: 'awaiting', sentAt: 'Hoy, 08:30' },
  { id: 'w2', workerName: 'Héctor Arriaga', workerInitials: 'HA', origin: 'owner', kind: 'change-time', punchType: 'exit', date: 'Vie 8 ene', originalTime: '14:00', requestedTime: '13:30', reason: 'Hora equivocada', note: 'La unidad se entregó a las 13:30.', status: 'disputed', sentAt: '8 ene', answer: 'Me quedé a descargar hasta las 14:00.' },
];
