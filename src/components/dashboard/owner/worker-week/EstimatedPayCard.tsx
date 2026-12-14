import { ESTIMATED_PAY } from '@/utils/data/workdays';
import { EstimateLegend } from '../../legal/EstimateLegend';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { Card } from '../../ui/Card';
import { TextField } from '../../ui/form/TextField';
import { Notice } from '../../ui/Notice';

type TEstimatedPayCardProps = {
  readOnly: boolean;
  /** Estado de ejemplo: todavía no hay salario capturado para esa semana. */
  missingWage?: boolean;
};

// Pago estimado de la semana y captura del salario diario de esa semana.
export const EstimatedPayCard = ({ readOnly, missingWage = false }: TEstimatedPayCardProps) => (
  <Card title="Pago estimado" description="Con el salario diario de esta semana.">
    <form className="flex items-end gap-2.5" onSubmit={(event) => event.preventDefault()}>
      <TextField
        label="Salario diario ordinario (sin horas extra)"
        inputMode="decimal"
        placeholder="0.00"
        defaultValue={missingWage ? undefined : ESTIMATED_PAY.dailyWage.replace('$', '')}
        icon={<span className="text-sm lg:text-sm">$</span>}
        disabled={readOnly}
        className="flex-1"
      />
      <ActionButton type="submit" variant="outline" disabled={readOnly}>Guardar</ActionButton>
    </form>

    {missingWage ? (
      <Notice title="Falta capturar el salario de esta semana" className="mt-5">Captúralo para ver el pago estimado.</Notice>
    ) : (
      <dl className="mt-5 divide-y divide-border text-sm tabular-nums lg:text-sm">
        {ESTIMATED_PAY.rows.map((row) => (
          <div key={row.label} className="flex justify-between gap-5 py-2.5">
            <dt className="text-lead">{row.label}</dt>
            <dd className="text-ink">{row.amount}</dd>
          </div>
        ))}
        <div className="flex justify-between gap-5 pt-2.5 text-base font-bold lg:text-lg">
          <dt>Total estimado</dt>
          <dd>{ESTIMATED_PAY.total}</dd>
        </div>
      </dl>
    )}
    <EstimateLegend className="mt-5" />
  </Card>
);
