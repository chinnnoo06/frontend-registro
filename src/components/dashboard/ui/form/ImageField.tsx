import { useId } from 'react';
import { HiOutlineArrowUpTray, HiOutlineTrash } from 'react-icons/hi2';
import { Avatar } from '../Avatar';
import { BUTTON_BASE, BUTTON_ICON, BUTTON_SIZE, BUTTON_VARIANT } from '../buttons/styles';
import { ActionButton } from '../buttons/ActionButton';

type TImageFieldProps = {
  label: string;
  initials: string;
  help: string;
  shape?: 'circle' | 'square';
  /** Muestra «Quitar» (ya hay imagen guardada). */
  canRemove?: boolean;
  optional?: boolean;
  disabled?: boolean;
};

// Foto o logo: vista previa (iniciales si no hay imagen), cambiar y quitar. Sin lógica de subida.
export const ImageField = ({ label, initials, help, shape = 'circle', canRemove = false, optional = false, disabled = false }: TImageFieldProps) => {
  const id = useId();

  return (
    <div className="flex flex-wrap items-center gap-5">
      <Avatar initials={initials} size="xl" shape={shape} />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-ink lg:text-sm">
          {label}
          {optional && <span className="ms-1 font-normal text-lead">(opcional)</span>}
        </p>
        <p className="text-xs text-lead lg:text-[0.8125rem]">{help}</p>
        <div className="mt-2.5 flex flex-wrap gap-2.5">
          <label htmlFor={id} className={`${BUTTON_BASE} ${BUTTON_SIZE.sm} ${BUTTON_VARIANT.outline} ${disabled ? 'pointer-events-none opacity-50' : ''}`}>
            <HiOutlineArrowUpTray className={BUTTON_ICON} aria-hidden />
            {canRemove ? 'Cambiar' : 'Subir imagen'}
          </label>
          <input id={id} type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" disabled={disabled} />
          {canRemove && (
            <ActionButton variant="ghost" size="sm" disabled={disabled}>
              <HiOutlineTrash className={BUTTON_ICON} aria-hidden />
              Quitar
            </ActionButton>
          )}
        </div>
      </div>
    </div>
  );
};
