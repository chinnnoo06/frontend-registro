import { useId, useState, type ChangeEvent, type ComponentPropsWithRef, type FocusEvent, type ReactNode } from 'react';
import { HiOutlineEye, HiOutlineEyeSlash } from 'react-icons/hi2';
import { maskPhone, maskRfc, PHONE_MESSAGE, PHONE_PATTERN, RFC_PATTERN, rfcMessage } from '@/utils/masks';
import { FieldLabel } from './FieldLabel';
import { FIELD_BOX, FIELD_DISABLED, FIELD_ERROR, FIELD_ERROR_TEXT, FIELD_HELP, FIELD_INPUT, FIELD_SIZE } from './styles';

type TTextFieldProps = Omit<ComponentPropsWithRef<'input'>, 'size'> & {
  label: string;
  /** Ya no se muestra: los campos van sin icono, como en la referencia. */
  icon?: ReactNode;
  help?: ReactNode;
  error?: string;
  optional?: boolean;
  labelExtra?: ReactNode;
  suffix?: ReactNode;
  size?: keyof typeof FIELD_SIZE;
  /** Formatea mientras escribe y valida al salir del campo. */
  mask?: 'phone' | 'rfc12' | 'rfc13';
};

// Campo de texto: etiqueta, icono opcional, placeholder, ayuda y error de ejemplo. Las contraseñas llevan botón para mostrarlas.
export const TextField = ({ label, help, error, optional, labelExtra, suffix, size = 'md', type = 'text', className = '', disabled, readOnly, mask, defaultValue, onChange, onBlur, ...props }: TTextFieldProps) => {
  const id = useId();
  delete (props as { icon?: ReactNode }).icon;
  const [visible, setVisible] = useState(false);
  const isPassword = type === 'password';
  const locked = disabled || readOnly;
  const rfcLength = mask === 'rfc12' ? 12 : 13;
  const format = (value: string) => (mask === 'phone' ? maskPhone(value) : mask ? maskRfc(value, rfcLength) : value);
  const [value, setValue] = useState(() => format(String(defaultValue ?? '')));
  const [maskError, setMaskError] = useState<string>();
  const validate = (current: string) => {
    if (!mask || !current) return undefined;
    if (mask === 'phone') return PHONE_PATTERN.test(current) ? undefined : PHONE_MESSAGE;
    return RFC_PATTERN[rfcLength].test(current) ? undefined : rfcMessage(rfcLength);
  };
  // Si cambia el tipo de persona, se recorta el RFC y se vuelve a validar.
  const [lastMask, setLastMask] = useState(mask);
  if (lastMask !== mask) {
    setLastMask(mask);
    const next = format(value);
    setValue(next);
    if (maskError) setMaskError(validate(next));
  }
  const shownError = error ?? maskError;
  const maskProps = mask
    ? {
        value,
        inputMode: mask === 'phone' ? ('tel' as const) : ('text' as const),
        autoCapitalize: mask === 'phone' ? undefined : 'characters',
        maxLength: mask === 'phone' ? 12 : rfcLength,
        onChange: (event: ChangeEvent<HTMLInputElement>) => {
          const next = format(event.target.value);
          setValue(next);
          if (maskError) setMaskError(validate(next));
          onChange?.(event);
        },
        onBlur: (event: FocusEvent<HTMLInputElement>) => {
          setMaskError(validate(value));
          onBlur?.(event);
        },
      }
    : { defaultValue, onChange, onBlur };

  return (
    <div className={className}>
      <FieldLabel htmlFor={id} optional={optional} extra={labelExtra}>{label}</FieldLabel>
      <div className={`${FIELD_BOX} ${FIELD_SIZE[size]} ${locked ? FIELD_DISABLED : ''} ${shownError ? FIELD_ERROR : ''}`}>
        <input
          id={id}
          type={isPassword && visible ? 'text' : type}
          disabled={disabled}
          readOnly={readOnly}
          aria-invalid={shownError ? true : undefined}
          className={`${FIELD_INPUT} ${locked ? 'text-muted-foreground' : ''}`}
          {...props}
          {...maskProps}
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
      {shownError ? <p className={FIELD_ERROR_TEXT}>{shownError}</p> : help && <p className={FIELD_HELP}>{help}</p>}
    </div>
  );
};
