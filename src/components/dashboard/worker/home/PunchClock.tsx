import { useEffect, useState } from 'react';
import { HiOutlineArrowRightOnRectangle, HiOutlinePause, HiOutlinePlay } from 'react-icons/hi2';
import type { TWorkState } from '@/types/worker';
import type { TWorkerAppState } from '@/types/layout';
import { LACTATION_HELP } from '@/utils/data/warnings';
import { ActionButton } from '../../ui/buttons/ActionButton';
import { Stamp } from '../../ui/Stamp';
import { StatusBadge } from '../../ui/StatusBadge';
import { WORK_STATE } from '../../workers/workerLabels';

type TPunchClockProps = {
  appState: TWorkerAppState;
};

const NEXT_ACTION: Record<TWorkState, { label: string; next: TWorkState; icon: typeof HiOutlinePlay }> = {
  'off-shift': { label: 'Registrar entrada', next: 'working', icon: HiOutlinePlay },
  working: { label: 'Iniciar descanso', next: 'on-break', icon: HiOutlinePause },
  'on-break': { label: 'Terminar descanso', next: 'working', icon: HiOutlinePlay },
};

const pad = (value: number) => String(value).padStart(2, '0');

// Estado, contador en vivo y un botón grande con la siguiente acción. Solo estado de interfaz.
export const PunchClock = ({ appState }: TPunchClockProps) => {
  const [state, setState] = useState<TWorkState>('working');
  const [seconds, setSeconds] = useState(5 * 3600 + 42 * 60);
  const canPunch = appState === 'normal';

  useEffect(() => {
    if (state === 'off-shift') return;
    const timer = window.setInterval(() => setSeconds((value) => value + 1), 1000);
    return () => window.clearInterval(timer);
  }, [state]);

  const { label, next, icon: Icon } = NEXT_ACTION[state];
  const time = `${pad(Math.floor(seconds / 3600))}:${pad(Math.floor((seconds % 3600) / 60))}:${pad(seconds % 60)}`;

  return (
    <section className="rounded-2xl border border-border bg-card p-5 text-center">
      <StatusBadge tone={WORK_STATE[state].tone}>{WORK_STATE[state].label}</StatusBadge>
      <p className="mt-5 text-[3rem] leading-none font-bold tracking-[-0.02em] text-ink tabular-nums lg:text-[3rem]" aria-live="polite">{time}</p>
      <p className="mt-2.5 text-sm text-lead lg:text-sm">Trabajado hoy · entraste a las 06:00</p>
      <div className="mt-5">
        <Stamp>Entrada registrada · 06:00</Stamp>
      </div>

      <ActionButton size="xl" width="full" className="mt-10" disabled={!canPunch} onClick={() => setState(next)}>
        <Icon className="size-6 lg:size-6" aria-hidden /> {label}
      </ActionButton>
      {state === 'working' && canPunch && (
        <ActionButton size="lg" width="full" variant="outline" className="mt-2.5" onClick={() => setState('off-shift')}>
          <HiOutlineArrowRightOnRectangle className="size-5 lg:size-5" aria-hidden /> Registrar salida
        </ActionButton>
      )}
      {!canPunch && <p className="mt-2.5 text-sm font-semibold text-alert lg:text-sm">No puedes marcar por ahora. Habla con tu patrón.</p>}
      {state === 'working' && canPunch && <p className="mt-5 text-xs leading-relaxed text-lead lg:text-xs">{LACTATION_HELP}</p>}
    </section>
  );
};
