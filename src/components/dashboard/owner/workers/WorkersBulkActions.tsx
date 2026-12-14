import type { Table } from '@tanstack/react-table';
import { Download } from 'lucide-react';
import { toast } from 'sonner';
import type { TWorker } from '@/types/worker';
import { DataTableBulkActions } from '../../data-table/bulk-actions';
import { Button } from '../../ui/shadcn/button';

type TWorkersBulkActionsProps = {
  table: Table<TWorker>;
};

// Acciones para los trabajadores elegidos en la tabla.
export const WorkersBulkActions = ({ table }: TWorkersBulkActionsProps) => (
  <DataTableBulkActions table={table} entityName="trabajadores">
    <Button
      variant="outline"
      size="sm"
      onClick={() => {
        toast.success(`Descargamos los registros de ${table.getFilteredSelectedRowModel().rows.length} trabajadores`);
        table.resetRowSelection();
      }}
    >
      <Download /> Descargar registros
    </Button>
  </DataTableBulkActions>
);
