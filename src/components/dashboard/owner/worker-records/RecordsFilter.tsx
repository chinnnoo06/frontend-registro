import { ActionButton } from '../../ui/buttons/ActionButton';
import { TextField } from '../../ui/form/TextField';

type TRecordsFilterProps = {
  from: string;
  to: string;
};

// Filtro desde / hasta (máximo 31 días). Va en la URL: ?desde=&hasta=.
export const RecordsFilter = ({ from, to }: TRecordsFilterProps) => (
  <form className="flex flex-wrap items-end gap-2.5" onSubmit={(event) => event.preventDefault()}>
    <TextField label="Desde" type="date" defaultValue={from} className="w-full sm:w-48" />
    <TextField label="Hasta" type="date" defaultValue={to} className="w-full sm:w-48" help="Hasta 31 días." />
    <ActionButton type="submit" variant="outline" className="mb-5">Ver</ActionButton>
  </form>
);
