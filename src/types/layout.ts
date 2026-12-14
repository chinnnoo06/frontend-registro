// Lo que los layouts comparten con sus páginas por useOutletContext (estados de ejemplo de la fase de diseño).

export type TOwnerOutletContext = {
  /** Servicio vencido: los botones de crear, editar y borrar se ven deshabilitados. */
  readOnly: boolean;
};

/** Estado de ejemplo de la app del trabajador (?estado=suspendida | vencido | sin-conexion). */
export type TWorkerAppState = 'normal' | 'suspended' | 'expired' | 'offline';

export type TWorkerOutletContext = {
  appState: TWorkerAppState;
};

/** Banner del servicio en el panel del dueño. */
export type TServiceBannerState = 'expiring' | 'grace' | 'expired';
