import { useId, type ComponentPropsWithRef, type ReactNode } from 'react';
import { HiOutlineCheck } from 'react-icons/hi2';

type TCheckboxProps = Omit<ComponentPropsWithRef<'input'>, 'type'> & {
  children: ReactNode;
};

// Casilla de aceptación (aviso de privacidad, términos), con el acabado del Checkbox de shadcn/ui.
export const Checkbox = ({ children, className = '', ...props }: TCheckboxProps) => {
  const id = useId();

  return (
    <div className={`flex items-start gap-3 ${className}`}>
      <span className="relative mt-0.5 grid size-4 shrink-0 place-items-center">
        <input
          id={id}
          type="checkbox"
          className="peer size-4 cursor-pointer appearance-none rounded-[4px] border border-input shadow-xs transition-shadow outline-none checked:border-primary checked:bg-primary focus-visible:ring-[3px] focus-visible:ring-ring/50 dark:bg-input/30"
          {...props}
        />
        <HiOutlineCheck className="pointer-events-none absolute size-3.5 text-white opacity-0 peer-checked:opacity-100" aria-hidden />
      </span>
      <label htmlFor={id} className="cursor-pointer text-sm leading-snug">
        {children}
      </label>
    </div>
  );
};
