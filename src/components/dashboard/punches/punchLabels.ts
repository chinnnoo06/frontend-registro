import type { TPunchType } from '@/types/punch';

export const PUNCH_TYPE: Record<TPunchType, string> = {
  entry: 'Entrada',
  'break-start': 'Inicio de descanso',
  'break-end': 'Fin de descanso',
  exit: 'Salida',
};
