import { useState, type ReactNode } from 'react';
import { useSimulatedDownload } from '@/hooks/useSimulatedDownload';
import { SubmitButton } from '../ui/buttons/SubmitButton';
import { Button } from '../ui/shadcn/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/shadcn/dialog';
import { Input } from '../ui/shadcn/input';
import { Label } from '../ui/shadcn/label';
import { exportFileName, type TExportFormat } from './exportFormats';
import { FormatPicker } from './FormatPicker';

type TExportDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description: ReactNode;
  /** Partes del nombre del archivo, antes del periodo (p. ej. ['registros', '3 trabajadores']). */
  fileParts: string[];
  formats?: TExportFormat[];
  defaultFormat?: TExportFormat;
  defaultFrom?: string;
  defaultTo?: string;
  /** Al terminar la descarga (p. ej. limpiar la selección de la tabla). */
  onDownloaded?: () => void;
};

// Diálogo para exportar: periodo (desde / hasta), formato y «Descargar» con «Generando…».
export const ExportDialog = ({
  open,
  onOpenChange,
  title,
  description,
  fileParts,
  formats,
  defaultFormat = 'pdf',
  defaultFrom = '2027-01-04',
  defaultTo = '2027-01-10',
  onDownloaded,
}: TExportDialogProps) => {
  const [from, setFrom] = useState(defaultFrom);
  const [to, setTo] = useState(defaultTo);
  const [format, setFormat] = useState<TExportFormat>(defaultFormat);
  const { pending, download } = useSimulatedDownload();
  const invalid = !from || !to || from > to;

  return (
    <Dialog open={open} onOpenChange={(next) => !pending && onOpenChange(next)}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader className="text-start">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <form
          id="export-form"
          className="grid gap-5"
          onSubmit={(event) => {
            event.preventDefault();
            if (invalid) return;
            download(exportFileName([...fileParts, from, 'al', to], format), () => {
              onOpenChange(false);
              onDownloaded?.();
            });
          }}
        >
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="grid gap-2">
              <Label htmlFor="export-from">Desde</Label>
              <Input id="export-from" type="date" value={from} max={to} onChange={(event) => setFrom(event.target.value)} className="block" />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="export-to">Hasta</Label>
              <Input id="export-to" type="date" value={to} min={from} onChange={(event) => setTo(event.target.value)} className="block" aria-invalid={invalid || undefined} />
            </div>
            {invalid && <p className="text-sm text-alert sm:col-span-2">La fecha «Hasta» debe ser igual o posterior a «Desde».</p>}
          </div>
          <div className="grid gap-2">
            <Label>Formato</Label>
            <FormatPicker value={format} onValueChange={setFormat} formats={formats} id="export-dialog-format" />
          </div>
        </form>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline" disabled={pending}>Cancelar</Button>
          </DialogClose>
          <SubmitButton form="export-form" pending={pending} pendingLabel="Generando…" disabled={invalid}>
            Descargar
          </SubmitButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
