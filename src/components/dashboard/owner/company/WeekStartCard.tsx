import { useState } from 'react';
import { COMPANY } from '@/utils/data/company';
import { WEEK_DAYS } from '@/utils/data/catalogs';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { Card } from '../../ui/Card';
import { SelectField } from '../../ui/form/SelectField';
import { InfoList } from '../../ui/InfoList';
import { Modal } from '../../ui/Modal';
import { Notice } from '../../ui/Notice';

type TWeekStartCardProps = {
  readOnly: boolean;
};

// Inicio de semana: día actual, cambio programado y modal de confirmación.
export const WeekStartCard = ({ readOnly }: TWeekStartCardProps) => {
  const [open, setOpen] = useState(false);
  const { day, from, shortWeek } = COMPANY.scheduledWeekStart;

  return (
    <Card title="Inicio de semana" description="Con él se cuentan las horas de cada semana y el corte semanal.">
      <InfoList items={[{ label: 'Día actual', value: COMPANY.weekStart }]} />
      <Notice tone="neutral" title={`Cambio programado: ${day.toLowerCase()}, desde el ${from}`} className="mt-5">{shortWeek}</Notice>
      <div className="mt-5 flex items-end gap-2.5">
        <SelectField label="Nuevo día de inicio" options={WEEK_DAYS} defaultValue={day} disabled={readOnly} className="flex-1" />
        <ActionButton variant="outline" disabled={readOnly} onClick={() => setOpen(true)}>Cambiar</ActionButton>
      </div>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="¿Cambiar el inicio de semana?"
        description={`El nuevo inicio de semana aplica desde el ${from}. ${shortWeek}`}
        footer={
          <>
            <ActionButton variant="outline" onClick={() => setOpen(false)}>Cancelar</ActionButton>
            <ActionButton onClick={() => setOpen(false)}>Confirmar cambio</ActionButton>
          </>
        }
      />
    </Card>
  );
};
