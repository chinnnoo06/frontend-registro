import { useState } from 'react';
import { useSearchParams } from 'react-router';
import { HiOutlineArrowDownTray, HiOutlineDocumentChartBar } from 'react-icons/hi2';
import { exportFileName, EXPORT_FORMATS, type TExportFormat } from '@/components/dashboard/export/exportFormats';
import { FormatPicker } from '@/components/dashboard/export/FormatPicker';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { ReportPreview } from '@/components/dashboard/owner/reports/ReportPreview';
import { Card } from '@/components/dashboard/ui/Card';
import { EmptyState } from '@/components/dashboard/ui/EmptyState';
import { Spinner } from '@/components/dashboard/ui/Spinner';
import { Badge } from '@/components/dashboard/ui/shadcn/badge';
import { Button } from '@/components/dashboard/ui/shadcn/button';
import { Input } from '@/components/dashboard/ui/shadcn/input';
import { Label } from '@/components/dashboard/ui/shadcn/label';
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/dashboard/ui/shadcn/select';
import { ReportSkeleton } from '@/components/dashboard/ui/skeletons/ReportSkeleton';
import { useDemoLoading } from '@/hooks/useDemoLoading';
import { useSimulatedDownload } from '@/hooks/useSimulatedDownload';
import { WORKERS } from '@/utils/data/workers';

const MONTHS = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];

// «2027-01-04» → «4 ene 2027».
const shortDate = (iso: string) => {
  const [year, month, day] = iso.split('-').map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
};

// /empresa/reportes?trabajador= — exportar el reporte de jornada de un trabajador por periodo, en PDF, Excel o CSV,
// con las correcciones y las impugnaciones visibles. Exportar sigue activo con el servicio vencido.
export const ReportsPage = () => {
  const loading = useDemoLoading();
  const [params, setParams] = useSearchParams();
  const workerId = params.get('trabajador') ?? '';
  const worker = WORKERS.find((item) => item.id === workerId);
  const [from, setFrom] = useState('2027-01-04');
  const [to, setTo] = useState('2027-01-10');
  const [format, setFormat] = useState<TExportFormat>('pdf');
  const { pending, download } = useSimulatedDownload();
  const invalidRange = !from || !to || from > to;
  const period = `${shortDate(from)} al ${shortDate(to)}`;

  const chooseWorker = (id: string) =>
    setParams(
      (current) => {
        current.set('trabajador', id);
        return current;
      },
      { replace: true },
    );

  return (
    <>
      <PageHeader title="Reportes" description="Descarga el registro de jornada de un trabajador, con sus correcciones e impugnaciones, para la nómina, el contador o una inspección." />
      <PageContent>
        {loading ? (
          <ReportSkeleton />
        ) : (
          <>
            <Card title="Qué quieres exportar" description="Elige a la persona, el periodo y el formato. Abajo ves cómo queda antes de descargarlo.">
              <form
                className="grid gap-5"
                onSubmit={(event) => {
                  event.preventDefault();
                  if (!worker || invalidRange) return;
                  download(exportFileName(['jornada', worker.name, from, 'al', to], format));
                }}
              >
                <div className="grid gap-4 md:grid-cols-[2fr_1fr_1fr]">
                  <div className="grid gap-2">
                    <Label htmlFor="report-worker">Trabajador</Label>
                    <Select value={workerId} onValueChange={chooseWorker}>
                      <SelectTrigger id="report-worker" className="w-full">
                        <SelectValue placeholder="Elige a un trabajador" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>Activos</SelectLabel>
                          {WORKERS.filter((item) => item.status === 'active').map((item) => (
                            <SelectItem key={item.id} value={item.id}>{item.name}</SelectItem>
                          ))}
                        </SelectGroup>
                        <SelectGroup>
                          <SelectLabel>De baja</SelectLabel>
                          {WORKERS.filter((item) => item.status !== 'active').map((item) => (
                            <SelectItem key={item.id} value={item.id}>{item.name}</SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="report-from">Desde</Label>
                    <Input id="report-from" type="date" value={from} max={to} onChange={(event) => setFrom(event.target.value)} className="block" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="report-to">Hasta</Label>
                    <Input id="report-to" type="date" value={to} min={from} onChange={(event) => setTo(event.target.value)} className="block" aria-invalid={invalidRange || undefined} />
                  </div>
                  {invalidRange && <p className="text-sm text-alert md:col-span-3">La fecha «Hasta» debe ser igual o posterior a «Desde».</p>}
                </div>
                <div className="grid gap-2">
                  <Label>Formato</Label>
                  <FormatPicker value={format} onValueChange={setFormat} id="report-format" />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-5">
                  <p className="text-sm text-muted-foreground">
                    {worker ? <>Se descarga el {EXPORT_FORMATS[format].label} de <span className="font-medium text-foreground">{worker.name}</span>, del {period}.</> : 'Elige a un trabajador para descargar su reporte.'}
                  </p>
                  <Button type="submit" disabled={!worker || invalidRange || pending} aria-busy={pending || undefined}>
                    {pending ? <Spinner /> : <HiOutlineArrowDownTray />}
                    {pending ? 'Generando…' : 'Descargar'}
                  </Button>
                </div>
              </form>
            </Card>

            <Card
              title="Vista previa"
              description={worker ? 'Así queda el reporte. El Excel y el CSV llevan las mismas columnas, sin firmas.' : undefined}
              action={worker && <Badge variant="outline">{EXPORT_FORMATS[format].label}</Badge>}
            >
              {worker ? (
                <ReportPreview worker={worker} period={period} />
              ) : (
                <EmptyState title="Todavía no hay nada que mostrar" icon={<HiOutlineDocumentChartBar aria-hidden />}>
                  Elige a un trabajador arriba y aquí aparece su reporte de jornada, día por día, con las correcciones y las impugnaciones.
                </EmptyState>
              )}
            </Card>
          </>
        )}
      </PageContent>
    </>
  );
};
