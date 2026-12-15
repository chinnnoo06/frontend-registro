import { HiOutlineDocumentText, HiOutlineTableCells } from 'react-icons/hi2';
import { cn } from '@/utils/cn';
import { Label } from '../ui/shadcn/label';
import { RadioGroup, RadioGroupItem } from '../ui/shadcn/radio-group';
import { EXPORT_FORMATS, type TExportFormat } from './exportFormats';

type TFormatPickerProps = {
  value: TExportFormat;
  onValueChange: (value: TExportFormat) => void;
  formats?: TExportFormat[];
  id?: string;
};

// Elegir el formato del archivo: tarjetas con icono, nombre y para qué sirve.
export const FormatPicker = ({ value, onValueChange, formats = ['pdf', 'xlsx', 'csv'], id = 'export-format' }: TFormatPickerProps) => (
  <RadioGroup value={value} onValueChange={(next) => onValueChange(next as TExportFormat)} className={cn('grid gap-2', formats.length === 3 ? 'sm:grid-cols-3' : 'sm:grid-cols-2')} aria-label="Formato">
    {formats.map((format) => {
      const Icon = format === 'pdf' ? HiOutlineDocumentText : HiOutlineTableCells;
      return (
        <Label
          key={format}
          htmlFor={`${id}-${format}`}
          className="flex cursor-pointer items-start gap-3 rounded-md border p-3 font-normal transition-colors hover:bg-accent has-data-[state=checked]:border-primary has-data-[state=checked]:bg-primary/5"
        >
          <RadioGroupItem id={`${id}-${format}`} value={format} className="mt-0.5" />
          <span className="grid gap-0.5">
            <span className="flex items-center gap-1.5 font-medium">
              <Icon className="size-4" aria-hidden /> {EXPORT_FORMATS[format].label}
            </span>
            <span className="text-xs text-muted-foreground">{EXPORT_FORMATS[format].hint}</span>
          </span>
        </Label>
      );
    })}
  </RadioGroup>
);
