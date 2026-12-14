import { useId, useState, type ComponentPropsWithRef, type ReactNode } from 'react';
import { HiOutlineEye, HiOutlineEyeSlash } from 'react-icons/hi2';
import { FieldLabel } from './FieldLabel';
import { FIELD_BOX, FIELD_DISABLED, FIELD_ERROR, FIELD_ERROR_TEXT, FIELD_HELP, FIELD_ICON, FIELD_INPUT, FIELD_SIZE } from './styles';

type TTextFieldProps = Omit<ComponentPropsWithRef<'input'>, 'size'> & {
  label: string;
  icon?: ReactNode;
  help?: ReactNode;
  error?: string;
  optional?: boolean;
  labelExtra?: ReactNode;
  suffix?: ReactNode;
  size?: keyof typeof FIELD_SIZE;
};

// Campo de texto: etiqueta, icono opcional, placeholder, ayuda y error de ejemplo. Las contraseñas llevan botón para mostrarlas.
export const TextField = ({ label, icon, help, error, optional, labelExtra, suffix, size = 'md', type = 'text', className = '', disabled, readOnly, ...props }: TTextFieldProps) => {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const isPassword = type === 'password';
  const locked = disabled || readOnly;

  return (
    <div className={className}>
      <FieldLabel htmlFor={id} optional={optional} extra={labelExtra}>{label}</FieldLabel>
      <div className={`${FIELD_BOX} ${FIELD_SIZE[size]} ${locked ? FIELD_DISABLED : ''} ${error ? FIELD_ERROR : ''}`}>
        {icon && <span className={FIELD_ICON} aria-hidden>{icon}</span>}
        <input
          id={id}
          type={isPassword && visible ? 'text' : type}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={error ? true : undefined}
          className={`${FIELD_INPUT} ${locked ? 'text-muted-foreground' : ''}`}
          {...props}
        />
        {suffix}
        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible((value) => !value)}
            className="-me-2 grid size-7 cursor-pointer place-items-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground"
            aria-label={visible ? 'Ocultar contraseña' : 'Mostrar contraseña'}
          >
            {visible ? <HiOutlineEyeSlash className="size-4" aria-hidden /> : <HiOutlineEye className="size-4" aria-hidden />}
          </button>
        )}
      </div>
      {error ? <p className={FIELD_ERROR_TEXT}>{error}</p> : help && <p className={FIELD_HELP}>{help}</p>}
    </div>
  );
};
