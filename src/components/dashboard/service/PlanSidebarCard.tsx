import { Link } from 'react-router';
import { PLAN } from '@/utils/data/company';
import { ProgressBar } from '../ui/ProgressBar';

// Tarjeta del plan al pie de la barra lateral del dueño (se oculta con la barra plegada).
export const PlanSidebarCard = () => (
  <div className="rounded-lg border bg-background p-3 text-xs group-data-[collapsible=icon]:hidden">
    <div className="flex items-center justify-between">
      <span className="font-semibold">Plan {PLAN.name}</span>
      <span className="cifra text-muted-foreground">{PLAN.activeWorkers} de {PLAN.workerLimit}</span>
    </div>
    <ProgressBar value={(PLAN.activeWorkers / PLAN.workerLimit) * 100} label="Trabajadores activos contra el límite del plan" className="mt-2" />
    <div className="mt-2 flex items-center justify-between">
      <span className="font-medium text-alert">Vence en {PLAN.daysLeft} días</span>
      <Link to="/empresa/plan" className="font-medium underline-offset-4 hover:underline">Ver plan</Link>
    </div>
  </div>
);
