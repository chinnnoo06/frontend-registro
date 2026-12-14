import type { ReactNode } from 'react';

type TStampProps = {
  children: ReactNode;
  className?: string;
};

// El sello de «registrado» del manual: en rojo, uno por pantalla.
export const Stamp = ({ children, className = '' }: TStampProps) => (
  <span className={`inline-flex items-center gap-2.5 rounded-full border-[1.5px] border-red-stamp py-1 ps-1 pe-2.5 text-sm font-semibold text-red-stamp lg:text-sm ${className}`}>
    <span className="grid size-5 place-items-center rounded-md bg-red-stamp" aria-hidden>
      <svg viewBox="0 0 100 100" className="size-3.5">
        <path d="M64 41 V59 A18 18 0 0 1 28 59" fill="none" className="stroke-card" strokeWidth="15" />
        <circle cx="64" cy="24.5" r="9" className="fill-card" />
      </svg>
    </span>
    <span className="tabular-nums">{children}</span>
  </span>
);
