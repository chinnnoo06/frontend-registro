import { useMemo, useState } from 'react';
import { useOutletContext } from 'react-router';
import { toast } from 'sonner';
import { HiOutlineBanknotes, HiOutlineClock, HiOutlineUsers, HiOutlineWallet } from 'react-icons/hi2';
import { DataTable } from '@/components/dashboard/data-table/DataTable';
import { ExportMenu } from '@/components/dashboard/export/ExportMenu';
import { PageContent } from '@/components/dashboard/layout/PageContent';
import { PageHeader } from '@/components/dashboard/layout/PageHeader';
import { EstimateLegend } from '@/components/dashboard/legal/EstimateLegend';
import { OvertimeTrendChart } from '@/components/dashboard/owner/weekly-cut/OvertimeTrendChart';
import { getWeeklyCutColumns } from '@/components/dashboard/owner/weekly-cut/weeklyCutColumns';
import { Card } from '@/components/dashboard/ui/Card';
import { ProgressBar } from '@/components/dashboard/ui/ProgressBar';
import { Button } from '@/components/dashboard/ui/shadcn/button';
import { Input } from '@/components/dashboard/ui/shadcn/input';
import { DashboardSkeleton } from '@/components/dashboard/ui/skeletons/DashboardSkeleton';
import { StatCard } from '@/components/dashboard/ui/StatCard';
import { WeekNavigator } from '@/components/dashboard/week/WeekNavigator';
import { useDemoLoading } from '@/hooks/useDemoLoading';
import type { TOwnerOutletContext } from '@/types/layout';
import { stagger } from '@/utils/motion/variants';
import { TODAY } from '@/utils/data/today';
import { WEEKLY_CUT } from '@/utils/data/weeklyCut';

const toMinutes = (value: string) => {
  const [hours, minutes] = value.split(':').map(Number);
  return hours * 60 + minutes;
};

const sumHours = (key: 'ordinary' | 'double' | 'triple') => {
  const total = WEEKLY_CUT.reduce((sum, row) => sum + toMinutes(row[key]), 0);
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, '0')} h`;
};

// /empresa/corte-semanal?semana= — por defecto, la última semana terminada.
export const WeeklyCutPage = () => {
  const loading = useDemoLoading();
  const { readOnly } = useOutletContext<TOwnerOutletContext>();
  const [wages, setWages] = useState<Record<string, string>>(() => Object.fromEntries(WEEKLY_CUT.map((row) => [row.id, row.wage])));
  const [sameWage, setSameWage] = useState('');

  const captured = Object.values(wages).filter(Boolean).length;
  const columns = useMemo(
    () => getWeeklyCutColumns({ readOnly, wages, onWageChange: (id, value) => setWages((current) => ({ ...current, [id]: value })) }),
    [readOnly, wages],
  );

  return (
    <>
      <PageHeader
        title="Corte semanal"
        description="Horas de toda tu gente en la semana y su salario diario. Con eso calculamos el pago estimado."
        actions={
          <>
            <WeekNavigator label={TODAY.lastClosedWeek} caption="Última semana terminada" />
            <ExportMenu fileParts={['corte semanal', '2027-01-04', 'al', '2027-01-10']} label="Exportar corte" />
          </>
        }
      />
      <PageContent>
        {loading ? (
          <DashboardSkeleton />
        ) : (
          <>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <StatCard style={stagger(0)} label="Con horas" value={WEEKLY_CUT.length} caption="trabajadores esta semana" icon={<HiOutlineUsers />} />
              <StatCard style={stagger(1)} label="Ordinarias" value={sumHours('ordinary')} caption="suma de la plantilla" icon={<HiOutlineClock />} hint="Horas dentro de la jornada legal de cada trabajador." />
              <StatCard style={stagger(2)} label="Extra" value={sumHours('double')} caption={`dobles · ${sumHours('triple')} triples`} icon={<HiOutlineBanknotes />} hint="Dobles: las primeras 9 extra de la semana. Triples: las que pasan de 9 (art. 68 LFT)." />
              <StatCard
                style={stagger(3)}
                label="Salarios capturados"
                value={`${captured} de ${WEEKLY_CUT.length}`}
                caption={<ProgressBar value={(captured / WEEKLY_CUT.length) * 100} tone={captured === WEEKLY_CUT.length ? 'active' : 'ink'} label="Salarios capturados" className="mt-1" />}
                highlight={captured < WEEKLY_CUT.length}
                icon={<HiOutlineWallet />}
              />
            </div>

            <Card title="Horas extra por semana" description="Las últimas 8 semanas de toda la plantilla, para ver si van subiendo.">
              <OvertimeTrendChart />
            </Card>

            <Card
              title="Salarios de la semana"
              description="Prellenamos el salario de la semana anterior. Cámbialo donde haga falta y guarda."
              action={
                <form
                  className="flex items-center gap-2"
                  onSubmit={(event) => {
                    event.preventDefault();
                    setWages(Object.fromEntries(WEEKLY_CUT.map((row) => [row.id, sameWage])));
                    toast.success('Pusimos el mismo salario a todos', { description: 'Revisa y guarda los salarios.' });
                  }}
                >
                  <Input
                    value={sameWage}
                    onChange={(event) => setSameWage(event.target.value.replace(/[^\d.]/g, ''))}
                    inputMode="decimal"
                    placeholder="$ 0.00"
                    aria-label="Salario diario para todos"
                    disabled={readOnly}
                    className="cifra h-8 w-28"
                  />
                  <Button type="submit" variant="outline" size="sm" disabled={readOnly || !sameWage}>
                    Usar para todos
                  </Button>
                </form>
              }
              footer={
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <EstimateLegend className="max-w-2xl" />
                  <Button disabled={readOnly} onClick={() => toast.success('Guardamos los salarios', { description: 'El pago estimado ya está actualizado.' })}>
                    Guardar salarios
                  </Button>
                </div>
              }
            >
              <DataTable data={WEEKLY_CUT} columns={columns} searchKey="name" searchPlaceholder="Buscar trabajador…" pageSize={20} emptyText="Nadie tiene horas esta semana." />
            </Card>
          </>
        )}
      </PageContent>
    </>
  );
};
