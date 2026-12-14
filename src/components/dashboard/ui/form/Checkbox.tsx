import { useId, type ComponentPropsWithRef, type ReactNode } from 'react';
import { HiOutlineCheck } from 'react-icons/hi2';

type TCheckboxProps = Omit<ComponentPropsWithRef<'input'>, 'type'> & {
  children: ReactNode;
};

// Casilla de aceptación (aviso de privacidad, términos).
export const Checkbox = ({ children, className = '', ...props }: TCheckboxProps) => {
  const id = useId();

  return (
    <div className={`flex items-start gap-2.5 ${className}`}>
      <span className="relative mt-0.5 grid size-5 shrink-0 place-items-center">
        <input
          id={id}
          type="checkbox"
          className="peer size-5 cursor-pointer appearance-none rounded-md border border-lead/50 bg-card transition-colors checked:border-ink checked:bg-ink focus-visible:ring-4 focus-visible:ring-ink/10 focus-visible:outline-none"
          {...props}
        />
        <HiOutlineCheck className="pointer-events-none absolute size-3.5 text-card opacity-0 peer-checked:opacity-100" strokeWidth={3} aria-hidden />
      </span>
      <label htmlFor={id} className="cursor-pointer text-sm leading-relaxed text-ink/85 lg:text-sm">
        {children}
      </label>
    </div>
  );
};
