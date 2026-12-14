import { useEffect, type ReactNode } from 'react';
import { HiOutlineXMark } from 'react-icons/hi2';
import { IconButton } from './buttons/IconButton';
import { SectionTitle } from './SectionTitle';

type TModalProps = {
  open: boolean;
  onClose?: () => void;
  title: string;
  description?: ReactNode;
  children?: ReactNode;
  footer?: ReactNode;
  size?: 'md' | 'lg';
  /** Modal obligatorio: no se cierra con Esc, ni con el fondo, ni con la X. */
  required?: boolean;
};

const SIZE = { md: 'max-w-lg', lg: 'max-w-2xl' } as const;

// Modal del dashboard. Solo transición de opacidad al abrir (sin animaciones de entrada).
export const Modal = ({ open, onClose, title, description, children, footer, size = 'md', required = false }: TModalProps) => {
  useEffect(() => {
    if (!open || required) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && onClose?.();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, required, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-5" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-ink/40 transition-opacity" onClick={required ? undefined : onClose} aria-hidden />
      <div className={`relative flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-xl border border-border bg-card sm:rounded-xl ${SIZE[size]}`}>
        <header className="flex items-start gap-5 border-b border-border p-5">
          <div className="min-w-0 flex-1">
            <SectionTitle as="h2" size="section">{title}</SectionTitle>
            {description && <div className="mt-1 text-sm text-lead lg:text-sm">{description}</div>}
          </div>
          {!required && (
            <IconButton aria-label="Cerrar" size="sm" onClick={onClose} className="-me-1 -mt-1">
              <HiOutlineXMark className="size-5 lg:size-5" aria-hidden />
            </IconButton>
          )}
        </header>
        {children && <div className="overflow-y-auto p-5">{children}</div>}
        {footer && <footer className="flex flex-col-reverse gap-2.5 border-t border-border bg-paper/60 p-5 sm:flex-row sm:justify-end">{footer}</footer>}
      </div>
    </div>
  );
};
