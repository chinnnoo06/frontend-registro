import { useId, type ComponentPropsWithRef, type ReactNode } from 'react';
import { FieldLabel } from './FieldLabel';
import { FIELD_BOX, FIELD_ERROR, FIELD_ERROR_TEXT, FIELD_HELP } from './styles';

type TTextAreaFieldProps = ComponentPropsWithRef<'textarea'> & {
  label: string;
  help?: ReactNode;
  error?: string;
  optional?: boolean;
};

export const TextAreaField = ({ label, help, error, optional, rows = 3, className = '', ...props }: TTextAreaFieldProps) => {
  const id = useId();

  return (
    <div className={className}>
      <FieldLabel htmlFor={id} optional={optional}>{label}</FieldLabel>
      <div className={`${FIELD_BOX} items-start py-2.5 ${error ? FIELD_ERROR : ''}`}>
        <textarea
          id={id}
          rows={rows}
          aria-invalid={error ? true : undefined}
          className="min-w-0 flex-1 resize-none bg-transparent text-sm leading-relaxed text-ink outline-none placeholder:text-lead/60 lg:text-[0.9375rem]"
          {...props}
        />
      </div>
      {error ? <p className={FIELD_ERROR_TEXT}>{error}</p> : help && <p className={FIELD_HELP}>{help}</p>}
    </div>
  );
};
