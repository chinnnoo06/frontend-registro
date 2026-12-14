import type { TPunchFlag } from './worker';

// Marcas de una jornada (historial del dueño y del trabajador).

export type TPunchType = 'entry' | 'break-start' | 'break-end' | 'exit';

export type TPunch = {
  id: string;
  type: TPunchType;
  time: string;
  /** Hora antes de una corrección, si la hubo. */
  previousTime?: string;
  flag?: TPunchFlag;
};

export type TWorkday = {
  id: string;
  date: string;
  dayLabel: string;
  punches: TPunch[];
  worked: string;
  breaks: string;
  dayType: string;
};

/** Un día del resumen semanal (solo horas). */
export type TWeekDay = {
  day: string;
  date: string;
  ordinary: string;
  double: string;
  triple: string;
  breaks: string;
  worked: string;
  dayType: string;
  toReview?: boolean;
  isRestDay?: boolean;
};

/** Correcciones que hace el dueño desde los registros de un trabajador. */
export type TOwnerPunchAction = 'change-time' | 'add-punch' | 'add-workday' | 'confirm-exit';
