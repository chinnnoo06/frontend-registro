import { useId, type ComponentPropsWithRef, type ReactNode } from 'react';
import { HiOutlineChevronDown } from 'react-icons/hi2';
import { FieldLabel } from './FieldLabel';
import { FIELD_BOX, FIELD_DISABLED, FIELD_HELP, FIELD_INPUT, FIELD_SIZE } from './styles';

type TSelectFieldProps = Omit<ComponentPropsWithRef<'select'>, 'size'> & {
  label: string;
  options: readonly string[];
  placeholder?: string;
  /** Ya no se muestra: los campos van sin icono, como en la referencia. */
  icon?: ReactNode;
  help?: ReactNode;
  optional?: boolean;
  size?: keyof typeof FIELD_SIZE;
};

// Lista desplegable con el mismo aspecto que TextField. Con placeholder, arranca sin opción elegida.
export const SelectField = ({ label, options, placeholder, help, optional, size = 'md', className = '', defaultValue, disabled, ...props }: TSelectFieldProps) => {
  const id = useId();
  delete (props as { icon?: ReactNode }).icon;
  const usePlaceholder = Boolean(placeholder) && defaultValue === undefined && props.value === undefined;

  return (
    <div className={className}>
      <FieldLabel htmlFor={id} optional={optional}>{label}</FieldLabel>
      <div className={`${FIELD_BOX} ${FIELD_SIZE[size]} relative ${disabled ? FIELD_DISABLED : ''}`}>
        <select
          id={id}
          disabled={disabled}
          defaultValue={usePlaceholder ? '' : defaultValue}
          required={usePlaceholder || props.required}
          className={`${FIELD_INPUT} cursor-pointer appearance-none bg-transparent pe-5 invalid:text-muted-foreground [&>option]:bg-popover`}
          {...props}
        >
          {placeholder && <option value="" disabled>{placeholder}</option>}
          {options.map((option) => (
            <option key={option} value={option} className="text-foreground">{option}</option>
          ))}
        </select>
        <HiOutlineChevronDown className="pointer-events-none absolute end-3 size-4 text-muted-foreground opacity-50" aria-hidden />
      </div>
      {help && <p className={FIELD_HELP}>{help}</p>}
    </div>
  );
};
