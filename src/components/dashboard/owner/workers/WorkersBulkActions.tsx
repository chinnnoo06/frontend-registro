import { useState } from 'react';
import type { Table } from '@tanstack/react-table';
import { HiOutlineArrowDownTray } from 'react-icons/hi2';
import type { TWorker } from '@/types/worker';
import { DataTableBulkActions } from '../../data-table/bulk-actions';
import { ExportDialog } from '../../export/ExportDialog';
import { Button } from '../../ui/shadcn/button';

type TWorkersBulkActionsProps = {
  table: Table<TWorker>;
};

// Acciones para los trabajadores elegidos en la tabla. Descargar sigue activo con el servicio vencido.
export const WorkersBulkActions = ({ table }: TWorkersBulkActionsProps) => {
  const [open, setOpen] = useState(false);
  const selected = table.getFilteredSelectedRowModel().rows.map((row) => row.original);
  const who = selected.length === 1 ? selected[0].name : `${selected.length} trabajadores`;

  return (
    <>
      <DataTableBulkActions table={table} entityName="trabajadores">
        <Button variant="outline" size="sm" onClick={() => setOpen(true)}>
          <HiOutlineArrowDownTray /> Descargar registros
        </Button>
      </DataTableBulkActions>
      {open && (
        <ExportDialog
          open={open}
          onOpenChange={setOpen}
          title="Descargar registros"
          description={
            <>
              Registro de jornada de <span className="font-medium text-foreground">{who}</span>, con sus correcciones e impugnaciones. En PDF va un reporte por persona; en Excel y CSV, todos juntos.
            </>
          }
          fileParts={['registros', who]}
          onDownloaded={() => table.resetRowSelection()}
        />
      )}
    </>
  );
};
