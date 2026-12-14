import { ActionButton } from '../../ui/buttons/ActionButton';
import { TextField } from '../../ui/form/TextField';

type TWorkerHistoryFilterProps = {
  from: string;
  to: string;
};

// Filtro desde / hasta (máximo 31 días), en columna para celular.
export const WorkerHistoryFilter = ({ from, to }: TWorkerHistoryFilterProps) => (
  <form className="mb-5 grid grid-cols-[1fr_1fr_auto] items-end gap-2.5" onSubmit={(event) => event.preventDefault()}>
    <TextField label="Desde" type="date" defaultValue={from} />
    <TextField label="Hasta" type="date" defaultValue={to} />
    <ActionButton type="submit" variant="outline" size="lg">Ver</ActionButton>
    <p className="col-span-3 -mt-1 text-xs text-muted-foreground">Hasta 31 días.</p>
  </form>
);
