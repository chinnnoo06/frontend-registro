// Avisos preventivos (límites, condición del trabajador, giro).

export type TWarningLevel = 'limit' | 'condition' | 'industry';

export type TWarning = {
  id: string;
  workerName?: string;
  title: string;
  detail: string;
  level: TWarningLevel;
};
