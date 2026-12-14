import { HiOutlineNoSymbol, HiOutlineSignalSlash } from 'react-icons/hi2';
import type { TWorkerAppState } from '@/types/layout';
import { Notice } from '../../ui/Notice';
import { SectionTitle } from '../../ui/SectionTitle';

type TWorkerStateScreenProps = {
  appState: Exclude<TWorkerAppState, 'normal'>;
};

// Avisos de la app del trabajador: empresa suspendida, servicio vencido o sin conexión.
export const WorkerStateScreen = ({ appState }: TWorkerStateScreenProps) => {
  if (appState === 'suspended') {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-border bg-card px-5 py-15 text-center">
        <span className="grid size-15 place-items-center rounded-full bg-bone text-ink">
          <HiOutlineNoSymbol className="size-7 lg:size-7" aria-hidden />
        </span>
        <SectionTitle size="section" className="mt-5">Tu empresa está suspendida por ahora</SectionTitle>
        <p className="mt-1 text-sm text-lead lg:text-base">Habla con tu patrón.</p>
      </div>
    );
  }

  if (appState === 'offline') {
    return (
      <Notice tone="neutral" title="Sin conexión">
        <span className="flex items-start gap-2.5">
          <HiOutlineSignalSlash className="mt-0.5 size-4 shrink-0 lg:size-4.5" aria-hidden />
          Te mostramos lo último guardado. No puedes marcar hasta que vuelvas a tener internet.
        </span>
      </Notice>
    );
  }

  return <Notice title="El servicio de tu empresa venció">Puedes consultar tus horas, pero no marcar. Habla con tu patrón.</Notice>;
};
