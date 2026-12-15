import { HiOutlineArrowDownTray, HiOutlineDocumentText, HiOutlineTableCells } from 'react-icons/hi2';
import { useSimulatedDownload } from '@/hooks/useSimulatedDownload';
import { Spinner } from '../ui/Spinner';
import { Button } from '../ui/shadcn/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/shadcn/dropdown-menu';
import { EXPORT_FORMATS, exportFileName, type TExportFormat } from './exportFormats';

type TExportMenuProps = {
  /** Partes del nombre del archivo (p. ej. ['corte semanal', '2027-01-04']). */
  fileParts: string[];
  formats?: TExportFormat[];
  label?: string;
  size?: 'default' | 'sm';
};

// «Exportar» con menú de formato para algo que ya está en pantalla (un corte, una semana).
// Sigue activo con el servicio vencido: consultar y exportar siempre se puede.
export const ExportMenu = ({ fileParts, formats = ['pdf', 'xlsx', 'csv'], label = 'Exportar', size = 'default' }: TExportMenuProps) => {
  const { pending, download } = useSimulatedDownload();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size={size} disabled={pending} aria-busy={pending || undefined}>
          {pending ? <Spinner /> : <HiOutlineArrowDownTray />}
          {pending ? 'Generando…' : label}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-52">
        <DropdownMenuLabel className="text-xs font-normal text-muted-foreground">Descargar como</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {formats.map((format) => {
          const Icon = format === 'pdf' ? HiOutlineDocumentText : HiOutlineTableCells;
          return (
            <DropdownMenuItem key={format} onSelect={() => download(exportFileName(fileParts, format))}>
              <Icon /> {EXPORT_FORMATS[format].label}
              <span className="ms-auto text-xs text-muted-foreground">.{EXPORT_FORMATS[format].extension}</span>
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
