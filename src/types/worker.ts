// Formas de los datos de ejemplo de trabajadores (las usan varias pantallas del dueño y del trabajador).

export type TWorkState = 'working' | 'on-break' | 'off-shift';

/** Marca especial de una jornada. Solo existen estas dos en el MVP. */
export type TPunchFlag = 'to-review' | 'disagreement';

export type TWorkerCondition = 'pregnancy' | 'lactation';

export type TWorker = {
  id: string;
  name: string;
  initials: string;
  employeeNumber: string;
  username: string;
  position: string;
  phone: string;
  email?: string;
  birthDate: string;
  age: number;
  schedule?: { start: string; end: string };
  restDay: string;
  startDate: string;
  endDate?: string;
  status: 'active' | 'inactive';
  accountActivated: boolean;
  condition?: TWorkerCondition;
  /** Estado de ahora (panel «ahora» del dueño). */
  now: {
    state: TWorkState;
    since?: string;
    hoursToday: string;
    dailyLimit: string;
    flag?: TPunchFlag;
  };
};

/** Acciones sobre embarazo y lactancia. */
export type TConditionAction = 'register' | 'end' | 'edit';
