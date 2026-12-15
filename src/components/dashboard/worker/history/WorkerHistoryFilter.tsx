import { ActionButton } from '../../ui/buttons/ActionButton';
import { TextField } from '../../ui/form/TextField';

type TWorkerHistoryFilterProps = {
  from: string;
  to: string;
};

// Filtro desde / hasta (máximo 31 días). En celular, «Ver» baja a su propia línea.
export const WorkerHistoryFilter = ({ from, to }: TWorkerHistoryFilterProps) => (
  <form className="mb-5 grid grid-cols-2 items-end gap-2.5 sm:grid-cols-[1fr_1fr_auto] [&_input]:min-w-0" onSubmit={(event) => event.preventDefault()}>
    <TextField label="Desde" type="date" defaultValue={from} />
    <TextField label="Hasta" type="date" defaultValue={to} />
    <ActionButton type="submit" variant="outline" size="lg" className="col-span-2 sm:col-span-1">Ver</ActionButton>
    <p className="col-span-2 -mt-1 sm:col-span-3 text-xs text-muted-foreground">Hasta 31 días.</p>
  </form>
);
