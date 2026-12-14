import type { TCorrection } from '@/types/correction';

type TCorrectionChangeProps = {
  correction: TCorrection;
  size?: 'sm' | 'lg';
};

const SIZE = { sm: 'text-sm lg:text-sm', lg: 'text-2xl font-bold lg:text-[1.75rem]' } as const;

// Hora original → hora pedida (o entrada → salida para una jornada completa).
export const CorrectionChange = ({ correction, size = 'sm' }: TCorrectionChangeProps) => {
  if (correction.kind === 'add-workday') {
    return <span className={`tabular-nums ${SIZE[size]}`}><span className="font-semibold">{correction.requestedTime}</span> a <span className="font-semibold">{correction.requestedExit}</span></span>;
  }

  return (
    <span className={`inline-flex items-center gap-2.5 tabular-nums ${SIZE[size]}`}>
      <span className="text-lead line-through decoration-lead/60">{correction.originalTime ?? 'Sin marca'}</span>
      <span className="text-lead" aria-hidden>→</span>
      <span className="font-semibold text-ink">{correction.requestedTime}</span>
    </span>
  );
};
