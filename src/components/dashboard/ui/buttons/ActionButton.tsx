import { HiOutlineArrowPath } from 'react-icons/hi2';
import { cn } from '@/utils/cn';
import type { ComponentPropsWithRef } from 'react';
import type { TButtonSize, TButtonVariant, TButtonWidth } from './types';
import { BUTTON_BASE, BUTTON_DISABLED, BUTTON_SIZE, BUTTON_VARIANT, BUTTON_WIDTH } from './styles';

type TActionButtonProps = ComponentPropsWithRef<'button'> & {
  variant?: TButtonVariant;
  size?: TButtonSize;
  width?: TButtonWidth;
  loading?: boolean;
  loadingText?: string;
};

// Sin icono fijo: en el dashboard el icono (si lleva) se pasa en children con BUTTON_ICON.
export const ActionButton = ({
  children,
  variant = 'primary',
  size = 'md',
  width = 'fit',
  loading = false,
  loadingText = 'Guardando…',
  disabled,
  className,
  type = 'button',
  ...props
}: TActionButtonProps) => {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(BUTTON_BASE, BUTTON_SIZE[size], BUTTON_WIDTH[width], BUTTON_VARIANT[variant], BUTTON_DISABLED, className)}
    >
      {loading ? (
        <>
          <HiOutlineArrowPath className="size-4 animate-spin motion-reduce:animate-none" aria-hidden />
          {loadingText}
        </>
      ) : (
        children
      )}
    </button>
  );
};
