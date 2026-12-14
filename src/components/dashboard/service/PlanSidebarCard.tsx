import { Link } from 'react-router';
import { PLAN } from '@/utils/data/company';
import { ProgressBar } from '../ui/ProgressBar';

// Tarjeta del plan al pie del menú del dueño: trabajadores activos contra el límite y vencimiento.
export const PlanSidebarCard = () => (
  <div className="rounded-lg border border-border bg-paper p-2.5">
    <div className="flex items-center justify-between text-xs lg:text-xs">
      <span className="font-semibold text-ink">Plan {PLAN.name}</span>
      <span className="text-lead tabular-nums">{PLAN.activeWorkers} de {PLAN.workerLimit}</span>
    </div>
    <ProgressBar value={(PLAN.activeWorkers / PLAN.workerLimit) * 100} label="Trabajadores activos contra el límite del plan" className="mt-2.5" />
    <div className="mt-2.5 flex items-center justify-between text-xs lg:text-xs">
      <span className="font-semibold text-alert">Vence en {PLAN.daysLeft} días</span>
      <Link to="/empresa/plan" className="font-semibold text-ink underline-offset-4 hover:underline">Ver plan</Link>
    </div>
  </div>
);
