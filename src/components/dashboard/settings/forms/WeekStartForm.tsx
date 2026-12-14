import { useState } from 'react';
import { toast } from 'sonner';
import { WEEK_DAYS } from '@/utils/data/catalogs';
import { COMPANY } from '@/utils/data/company';
import { ConfirmDialog } from '../../ui/ConfirmDialog';
import { Alert, AlertDescription, AlertTitle } from '../../ui/shadcn/alert';
import { usePendingSubmit } from '@/hooks/usePendingSubmit';
import { SubmitButton } from '../../ui/buttons/SubmitButton';
import { Input } from '../../ui/shadcn/input';
import { Label } from '../../ui/shadcn/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/shadcn/select';

type TWeekStartFormProps = {
  readOnly: boolean;
};

// Inicio de semana: día actual, cambio programado y confirmación.
export const WeekStartForm = ({ readOnly }: TWeekStartFormProps) => {
  const { day, from, shortWeek } = COMPANY.scheduledWeekStart;
  const [next, setNext] = useState(day);
  const [open, setOpen] = useState(false);
  const { pending, wrap } = usePendingSubmit();

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        setOpen(true);
      }}
      className="space-y-8"
    >
      <div className="grid gap-2">
        <Label htmlFor="current-week-start">Día actual</Label>
        <Input id="current-week-start" value={COMPANY.weekStart} disabled readOnly />
      </div>
      <Alert>
        <AlertTitle>Cambio programado: {day.toLowerCase()}, desde el {from}</AlertTitle>
        <AlertDescription>{shortWeek}</AlertDescription>
      </Alert>
      <div className="grid gap-2">
        <Label htmlFor="next-week-start">Nuevo día de inicio</Label>
        <Select value={next} onValueChange={setNext} disabled={readOnly}>
          <SelectTrigger id="next-week-start" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {WEEK_DAYS.map((weekDay) => (
              <SelectItem key={weekDay} value={weekDay}>{weekDay}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <p className="text-sm text-muted-foreground">El cambio aplica desde la siguiente semana completa; nunca a mitad de un corte.</p>
      </div>
      <SubmitButton pending={pending} disabled={readOnly}>Programar cambio</SubmitButton>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="¿Cambiar el inicio de semana?"
        desc={`Las semanas empezarán en ${next.toLowerCase()} desde el ${from}. ${shortWeek}`}
        confirmText="Confirmar cambio"
        handleConfirm={() => {
          setOpen(false);
          wrap(() => toast.success('Programamos el cambio de inicio de semana', { description: `Aplica desde el ${from}.` }))(undefined);
        }}
      />
    </form>
  );
};
