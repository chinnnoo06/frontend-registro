import type { ReactNode } from 'react';
import { Logo } from '../../layout/Logo';
import type { TWorker } from '@/types/worker';
import { COMPANY } from '@/utils/data/company';
import { REPORT_EVENTS, REPORT_ROWS, REPORT_TOTALS, type TReportPunch, type TReportStatus } from '@/utils/data/reports';
import { SignatureLine } from '../../ui/SignatureLine';
import { StatusBadge } from '../../ui/StatusBadge';
import { Table, TableBody, TableCell, TableFooter, TableHead, TableHeader, TableRow } from '../../ui/shadcn/table';

const STATUS: Record<TReportStatus, { label: string; tone: 'active' | 'alert' | 'muted' | 'primary' } | null> = {
  ok: null,
  corrected: { label: 'Corregida', tone: 'active' },
  disputed: { label: 'Impugnada', tone: 'primary' },
  'to-review': { label: 'Por revisar', tone: 'alert' },
  rest: { label: 'Descanso', tone: 'muted' },
};

// Una hora del reporte: si se corrigió, la original tachada y la final al lado.
const PunchCell = ({ punch }: { punch?: TReportPunch }) =>
  punch ? (
    <span className="cifra inline-flex items-center gap-1.5">
      {punch.previous && <s className="text-muted-foreground">{punch.previous}</s>}
      <span className={punch.previous ? 'font-semibold' : undefined}>{punch.time}</span>
    </span>
  ) : (
    <span className="text-muted-foreground">—</span>
  );

const Field = ({ label, children }: { label: string; children: ReactNode }) => (
  <div>
    <dt className="text-xs text-muted-foreground">{label}</dt>
    <dd className="text-sm font-medium">{children}</dd>
  </div>
);

type TReportPreviewProps = {
  worker: TWorker;
  period: string;
};

// Vista previa del reporte de jornada: así sale el PDF. El Excel y el CSV llevan las mismas columnas.
export const ReportPreview = ({ worker, period }: TReportPreviewProps) => (
  <article className="rounded-lg border bg-background p-5 text-sm shadow-xs sm:p-8" aria-label={`Reporte de jornada de ${worker.name}`}>
    <header className="flex flex-wrap items-start justify-between gap-4 border-b pb-5">
      <div>
        <p className="text-base font-semibold">{COMPANY.legalName}</p>
        <p className="text-xs text-muted-foreground">RFC {COMPANY.rfc} · {COMPANY.address}</p>
      </div>
      <div className="sm:text-end">
        <p className="font-semibold">Reporte de jornada</p>
        <p className="text-xs text-muted-foreground">Del {period}</p>
      </div>
    </header>

    <dl className="grid grid-cols-2 gap-4 py-5 sm:grid-cols-4">
      <Field label="Trabajador">{worker.name}</Field>
      <Field label="No. de empleado">{worker.employeeNumber}</Field>
      <Field label="Puesto">{worker.position}</Field>
      <Field label="Horario">{worker.schedule ? `${worker.schedule.start} a ${worker.schedule.end}` : 'Sin horario fijo'} · descansa {worker.restDay.toLowerCase()}</Field>
    </dl>

    <div className="overflow-x-auto rounded-md border">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead>Día</TableHead>
            <TableHead>Entrada</TableHead>
            <TableHead>Descanso</TableHead>
            <TableHead>Salida</TableHead>
            <TableHead className="text-end">Trabajadas</TableHead>
            <TableHead className="text-end">Ordinarias</TableHead>
            <TableHead className="text-end">Dobles</TableHead>
            <TableHead className="text-end">Triples</TableHead>
            <TableHead>Estado</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {REPORT_ROWS.map((row) => {
            const status = STATUS[row.status];
            return (
              <TableRow key={row.date} className={row.status === 'rest' ? 'text-muted-foreground' : undefined}>
                <TableCell className="font-medium whitespace-nowrap">{row.day} {row.date}</TableCell>
                <TableCell><PunchCell punch={row.entry} /></TableCell>
                <TableCell className="whitespace-nowrap">
                  {row.breakStart ? (
                    <span className="inline-flex items-center gap-1"><PunchCell punch={row.breakStart} /> – <PunchCell punch={row.breakEnd} /></span>
                  ) : (
                    <span className="text-muted-foreground">—</span>
                  )}
                </TableCell>
                <TableCell><PunchCell punch={row.exit} /></TableCell>
                <TableCell className="cifra text-end">{row.worked}</TableCell>
                <TableCell className="cifra text-end">{row.ordinary}</TableCell>
                <TableCell className="cifra text-end">{row.double}</TableCell>
                <TableCell className="cifra text-end">{row.triple}</TableCell>
                <TableCell>{status && <StatusBadge tone={status.tone}>{status.label}</StatusBadge>}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
        <TableFooter>
          <TableRow>
            <TableCell colSpan={4} className="font-semibold">Total de la semana · descansos {REPORT_TOTALS.breaks}</TableCell>
            <TableCell className="cifra text-end font-semibold">{REPORT_TOTALS.worked}</TableCell>
            <TableCell className="cifra text-end font-semibold">{REPORT_TOTALS.ordinary}</TableCell>
            <TableCell className="cifra text-end font-semibold">{REPORT_TOTALS.double}</TableCell>
            <TableCell className="cifra text-end font-semibold">{REPORT_TOTALS.triple}</TableCell>
            <TableCell />
          </TableRow>
        </TableFooter>
      </Table>
    </div>

    <section className="pt-6">
      <h3 className="mb-3 font-semibold">Correcciones e impugnaciones del periodo</h3>
      <ul className="space-y-3">
        {REPORT_EVENTS.map((event) => (
          <li key={event.date} className="flex flex-col gap-1.5 sm:flex-row sm:items-start sm:gap-4">
            <span className="w-24 shrink-0 font-medium">{event.date}</span>
            <StatusBadge tone={event.tone} className="shrink-0">{event.kind}</StatusBadge>
            <span className="text-muted-foreground">{event.text}</span>
          </li>
        ))}
      </ul>
    </section>

    <div className="grid gap-8 pt-10 sm:grid-cols-2">
      <SignatureLine label="Firma del trabajador" />
      <SignatureLine label="Firma del patrón" />
    </div>

    <footer className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t pt-4 text-xs text-muted-foreground">
      <p className="max-w-xl">
        Horas calculadas por Jormenda con las marcas registradas, en la zona horaria de la empresa. Las correcciones muestran la hora original tachada y la final; las impugnaciones, lo que respondió el trabajador.
      </p>
      <span className="flex items-center gap-1.5">Generado con <Logo variant="lockup" className="h-4!" /></span>
    </footer>
  </article>
);
