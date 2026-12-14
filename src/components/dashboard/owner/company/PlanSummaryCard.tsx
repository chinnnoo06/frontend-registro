import { CalendarClock, MessageCircle, Users } from 'lucide-react';
import { PLAN } from '@/utils/data/company';
import { Button } from '../../ui/shadcn/button';
import { ProgressBar } from '../../ui/ProgressBar';
import { StatCard } from '../../ui/StatCard';
import { StatusBadge } from '../../ui/StatusBadge';
import { stagger } from '@/utils/motion/variants';

// Resumen del plan: nombre, trabajadores contra el límite, vencimiento y días de gracia.
export const PlanSummaryCard = () => (
  <div className="space-y-4">
    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-card px-6 py-5 shadow-sm">
      <div>
        <p className="text-sm text-muted-foreground">Tu plan</p>
        <p className="flex items-center gap-2 text-xl font-semibold">
          Plan {PLAN.name} <StatusBadge tone="alert">Por vencer</StatusBadge>
        </p>
      </div>
      <Button asChild>
        <a href="https://wa.me/" target="_blank" rel="noreferrer">
          <MessageCircle /> Renovar o cambiar de plan
        </a>
      </Button>
    </div>
    <div className="grid gap-4 sm:grid-cols-3">
      <StatCard
        style={stagger(0)}
        label="Trabajadores activos"
        value={`${PLAN.activeWorkers} de ${PLAN.workerLimit}`}
        icon={<Users />}
        caption={<ProgressBar value={(PLAN.activeWorkers / PLAN.workerLimit) * 100} label="Trabajadores activos contra el límite" className="mt-1" />}
      />
      <StatCard style={stagger(1)} label="Vence el" value={PLAN.expiresAt.replace(' de 2027', '')} caption={`Faltan ${PLAN.daysLeft} días`} icon={<CalendarClock />} />
      <StatCard style={stagger(2)} label="Días de gracia" value={PLAN.graceDays} caption="Pasado ese plazo solo podrás consultar." icon={<CalendarClock />} hint="Después de vencer, tu gente puede seguir marcando estos días." />
    </div>
  </div>
);
