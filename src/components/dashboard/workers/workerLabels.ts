import type { TStatusTone } from '@/types/status';
import type { TPunchFlag, TWorkerCondition, TWorkState } from '@/types/worker';

// Textos y tonos de los estados de un trabajador.

export const WORK_STATE: Record<TWorkState, { label: string; tone: TStatusTone }> = {
  working: { label: 'Trabajando', tone: 'active' },
  'on-break': { label: 'En descanso', tone: 'alert' },
  'off-shift': { label: 'Fuera de turno', tone: 'muted' },
};

export const PUNCH_FLAG: Record<TPunchFlag, { label: string; tone: TStatusTone }> = {
  'to-review': { label: 'A revisar', tone: 'alert' },
  disagreement: { label: 'En desacuerdo', tone: 'ink' },
};

export const CONDITION: Record<TWorkerCondition, string> = {
  pregnancy: 'Embarazo',
  lactation: 'Lactancia',
};
