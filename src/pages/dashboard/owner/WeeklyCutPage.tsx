import { useState } from 'react';
import { useOutletContext } from 'react-router';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { EstimateLegend } from '@/components/dashboard/legal/EstimateLegend';
import { WeeklyCutTable } from '@/components/dashboard/owner/weekly-cut/WeeklyCutTable';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { Card } from '@/components/dashboard/ui/Card';
import { ProgressBar } from '@/components/dashboard/ui/ProgressBar';
import { WeekNavigator } from '@/components/dashboard/week/WeekNavigator';
import type { TOwnerOutletContext } from '@/types/layout';
import { TODAY } from '@/utils/data/today';
import { WEEKLY_CUT } from '@/utils/data/weeklyCut';

// /empresa/corte-semanal?semana= — por defecto, la última semana terminada.
export const WeeklyCutPage = () => {
  const { readOnly } = useOutletContext<TOwnerOutletContext>();
  const [sameWage, setSameWage] = useState('');
  const [draft, setDraft] = useState('');
  const captured = sameWage ? WEEKLY_CUT.length : WEEKLY_CUT.filter((row) => row.wage).length;

  return (
    <>
      <PageHeader
        title="Corte semanal"
        description="Horas de toda tu gente en la semana y su salario diario. Con eso calculamos el pago estimado."
        actions={<WeekNavigator label={TODAY.lastClosedWeek} caption="Última semana terminada" />}
      />
      <PageContent>
        <Card flush footer={<EstimateLegend />}>
          <div className="flex flex-col gap-5 p-5 md:flex-row md:items-end md:justify-between">
            <div className="w-full max-w-xs">
              <p className="text-sm font-semibold text-ink lg:text-sm">
                <span className="tabular-nums">{captured} de {WEEKLY_CUT.length}</span> capturados
              </p>
              <ProgressBar value={(captured / WEEKLY_CUT.length) * 100} tone={captured === WEEKLY_CUT.length ? 'active' : 'ink'} label="Salarios capturados" className="mt-2.5" />
            </div>
            <form
              className="flex items-center gap-2.5"
              onSubmit={(event) => {
                event.preventDefault();
                setSameWage(draft);
              }}
            >
              <label className="flex h-10 w-36 items-center gap-1 rounded-lg border border-border bg-card px-2.5 focus-within:border-ink">
                <span className="text-sm text-lead lg:text-sm">$</span>
                <span className="sr-only">Salario diario para todos</span>
                <input value={draft} onChange={(event) => setDraft(event.target.value)} inputMode="decimal" placeholder="0.00" disabled={readOnly} className="w-full min-w-0 bg-transparent text-sm tabular-nums outline-none lg:text-sm" />
              </label>
              <ActionButton type="submit" variant="outline" disabled={readOnly || !draft}>Usar el mismo para todos</ActionButton>
            </form>
          </div>
          <WeeklyCutTable readOnly={readOnly} sameWage={sameWage} />
          <div className="flex justify-end border-t border-border p-5">
            <ActionButton disabled={readOnly}>Guardar salarios</ActionButton>
          </div>
        </Card>
      </PageContent>
    </>
  );
};
