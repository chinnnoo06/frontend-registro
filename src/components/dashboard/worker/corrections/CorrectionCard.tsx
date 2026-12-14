import type { ReactNode } from 'react';
import type { TCorrection } from '@/types/correction';
import { CorrectionChange } from '../../corrections/CorrectionChange';
import { CORRECTION_KIND, CORRECTION_STATUS } from '../../corrections/correctionLabels';
import { PUNCH_TYPE } from '../../punches/punchLabels';
import { StatusBadge } from '../../ui/StatusBadge';

type TCorrectionCardProps = {
  correction: TCorrection;
  actions?: ReactNode;
};

// Una solicitud del trabajador o una corrección del patrón, en tarjeta para celular.
export const CorrectionCard = ({ correction, actions }: TCorrectionCardProps) => (
  <article className="rounded-xl border border-border bg-card p-5">
    <div className="flex items-start justify-between gap-2.5">
      <div>
        <p className="text-sm font-semibold text-ink lg:text-base">{CORRECTION_KIND[correction.kind]}</p>
        <p className="text-xs text-lead lg:text-xs">{PUNCH_TYPE[correction.punchType]} del {correction.date} · {correction.sentAt}</p>
      </div>
      <StatusBadge tone={CORRECTION_STATUS[correction.status].tone}>{CORRECTION_STATUS[correction.status].label}</StatusBadge>
    </div>
    <div className="mt-5">
      <CorrectionChange correction={correction} size="lg" />
    </div>
    {correction.note && <p className="mt-2.5 text-sm text-lead lg:text-sm">«{correction.note}»</p>}
    {correction.answer && (
      <p className="mt-2.5 rounded-lg bg-paper p-2.5 text-sm text-ink lg:text-sm">
        <span className="font-semibold">{correction.origin === 'owner' ? 'Tu comentario' : 'Motivo del rechazo'}:</span> {correction.answer}
      </p>
    )}
    {actions && <div className="mt-5 grid grid-cols-2 gap-2.5">{actions}</div>}
  </article>
);
