import { HiOutlineChatBubbleLeftRight } from 'react-icons/hi2';
import { PLAN } from '@/utils/data/company';
import { BUTTON_ICON } from '../../ui/buttons/styles';
import { LinkButton } from '../../ui/buttons/LinkButton';
import { ProgressBar } from '../../ui/ProgressBar';
import { SectionLabel } from '../../ui/SectionLabel';
import { SectionTitle } from '../../ui/SectionTitle';
import { StatusBadge } from '../../ui/StatusBadge';

// Resumen del plan: nombre, trabajadores contra el límite, estado, vencimiento, días restantes y de gracia.
export const PlanSummaryCard = () => (
  <section className="overflow-hidden rounded-xl bg-ink p-5 text-card lg:p-10">
    <div className="flex flex-wrap items-start justify-between gap-5">
      <div>
        <SectionLabel className="text-card/60!">Tu plan</SectionLabel>
        <SectionTitle as="h2" className="mt-1 text-card">Plan {PLAN.name}</SectionTitle>
        <StatusBadge tone="alert" className="mt-2.5">Por vencer</StatusBadge>
      </div>
      <LinkButton href="https://wa.me/">
        <HiOutlineChatBubbleLeftRight className={BUTTON_ICON} aria-hidden /> Renovar o cambiar de plan
      </LinkButton>
    </div>
    <div className="mt-10 grid gap-5 sm:grid-cols-3">
      <div>
        <p className="text-sm text-card/70 lg:text-sm">Trabajadores activos</p>
        <p className="mt-1 text-2xl font-bold tabular-nums lg:text-[1.75rem]">{PLAN.activeWorkers} de {PLAN.workerLimit}</p>
        <ProgressBar value={(PLAN.activeWorkers / PLAN.workerLimit) * 100} tone="card" label="Trabajadores activos contra el límite" className="mt-2.5" />
      </div>
      <div>
        <p className="text-sm text-card/70 lg:text-sm">Vence el</p>
        <p className="mt-1 text-2xl font-bold tabular-nums lg:text-[1.75rem]">{PLAN.expiresAt.replace(' de 2027', '')}</p>
        <p className="text-sm text-card/70 lg:text-sm">Faltan {PLAN.daysLeft} días</p>
      </div>
      <div>
        <p className="text-sm text-card/70 lg:text-sm">Días de gracia</p>
        <p className="mt-1 text-2xl font-bold tabular-nums lg:text-[1.75rem]">{PLAN.graceDays}</p>
        <p className="text-sm text-card/70 lg:text-sm">Pasado ese plazo solo podrás consultar.</p>
      </div>
    </div>
  </section>
);
