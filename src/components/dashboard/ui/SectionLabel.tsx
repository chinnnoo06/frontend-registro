import type { ReactNode } from 'react';

// Etiqueta o subtítulo corto del dashboard (p. ej. arriba de un título o como encabezado de un grupo).
// Plantilla base: el diseño final se define aquí, en un solo lugar.

type TSectionLabelProps = {
    children: ReactNode;
    variant?: 'primary' | 'secondary' | 'alert';
    className?: string;
};

const COLOR = {
    primary: 'text-red-stamp',
    secondary: 'text-lead',
    alert: 'text-alert',
} as const;

export const SectionLabel = ({ children, variant = 'secondary', className = '' }: TSectionLabelProps) => (
    <span className={`${COLOR[variant]} inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.06em] lg:text-xs ${className}`}>
        {children}
    </span>
);
