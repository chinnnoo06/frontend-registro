import type { TNotification } from '@/types/notification';

// Notificaciones del dueño y del trabajador.

export const OWNER_NOTIFICATIONS: TNotification[] = [
  { id: 'n1', title: 'Nueva solicitud de corrección', detail: 'Carlos Villanueva pidió agregar su salida del viernes 8 (15:10).', when: 'Hace 2 h', read: false, kind: 'correction' },
  { id: 'n2', title: 'Héctor Arriaga impugnó tu corrección', detail: 'Salida del viernes 8: 14:00 → 13:30. Queda «en desacuerdo».', when: 'Ayer, 19:02', read: false, kind: 'correction' },
  { id: 'n3', title: 'Luis Ortega rebasó la jornada semanal', detail: 'Lleva 46:40 de 46:00 permitidas en 2027.', when: 'Ayer, 15:30', read: false, kind: 'warning' },
  { id: 'n4', title: 'Tu servicio vence en 15 días', detail: 'Renueva por WhatsApp antes del 24 de enero.', when: '9 ene', read: true, kind: 'service' },
  { id: 'n5', title: 'Miguel Ángel Rocha no ha activado su cuenta', detail: 'Mándale de nuevo su enlace de activación.', when: '9 ene', read: true, kind: 'account' },
];

export const WORKER_NOTIFICATIONS: TNotification[] = [
  { id: 'q1', title: 'Tu patrón corrigió un registro', detail: 'Fin de descanso del jueves 7: 11:50 → 11:40. Acéptala o impúgnala.', when: 'Hoy, 08:30', read: false, kind: 'correction' },
  { id: 'q2', title: 'Tu solicitud fue aprobada', detail: 'Entrada del miércoles 6: 06:12 → 06:00.', when: '6 ene', read: false, kind: 'correction' },
  { id: 'q3', title: 'Te acercas al tope de horas extra', detail: 'Llevas 4:15 de 9:00 esta semana.', when: '7 ene', read: true, kind: 'warning' },
];
