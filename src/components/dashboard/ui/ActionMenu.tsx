import { useEffect, useRef, useState, type ReactNode } from 'react';
import { HiOutlineEllipsisHorizontal } from 'react-icons/hi2';
import { IconButton } from './buttons/IconButton';

type TActionMenuItem = {
  label: string;
  icon?: ReactNode;
  onSelect?: () => void;
  disabled?: boolean;
  tone?: 'default' | 'danger';
};

type TActionMenuProps = {
  label: string;
  items: TActionMenuItem[];
};

const TONE = { default: 'text-ink', danger: 'text-red-stamp' } as const;

// Menú de acciones de una fila (los tres puntos). Se cierra al elegir o al hacer clic fuera.
export const ActionMenu = ({ label, items }: TActionMenuProps) => {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: MouseEvent) => !ref.current?.contains(event.target as Node) && setOpen(false);
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  return (
    <div ref={ref} className="relative inline-block text-start">
      <IconButton aria-label={label} aria-expanded={open} size="sm" onClick={() => setOpen((value) => !value)}>
        <HiOutlineEllipsisHorizontal className="size-5 lg:size-5" aria-hidden />
      </IconButton>
      {open && (
        <ul role="menu" className="absolute end-0 z-20 mt-1 w-60 rounded-lg border border-border bg-card p-1">
          {items.map((item) => (
            <li key={item.label} role="none">
              <button
                type="button"
                role="menuitem"
                disabled={item.disabled}
                onClick={() => {
                  item.onSelect?.();
                  setOpen(false);
                }}
                className={`flex w-full cursor-pointer items-center gap-2.5 rounded-md px-2.5 py-2.5 text-sm transition-colors hover:bg-bone disabled:cursor-not-allowed disabled:opacity-50 lg:text-sm ${TONE[item.tone ?? 'default']}`}
              >
                {item.icon}
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
