// Notificación del dueño o del trabajador.

export type TNotification = {
  id: string;
  title: string;
  detail: string;
  when: string;
  read: boolean;
  kind: 'correction' | 'warning' | 'service' | 'account';
};
