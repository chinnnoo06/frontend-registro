import { useState, type InputHTMLAttributes, type Ref } from 'react';
import { HiOutlineEye, HiOutlineEyeSlash } from 'react-icons/hi2';
import { cn } from '@/utils/cn';
import { Button } from './button';

type TPasswordInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  ref?: Ref<HTMLInputElement>;
};

// Campo de contraseña con botón para mostrarla (igual que en la referencia).
export const PasswordInput = ({ className, disabled, ref, ...props }: TPasswordInputProps) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className={cn('relative rounded-md', className)}>
      <input
        type={showPassword ? 'text' : 'password'}
        className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 pe-9 text-sm shadow-xs transition-colors placeholder:text-muted-foreground focus-visible:ring-1 focus-visible:ring-ring focus-visible:outline-hidden disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-alert dark:bg-input/30"
        ref={ref}
        disabled={disabled}
        {...props}
      />
      <Button
        type="button"
        size="icon"
        variant="ghost"
        disabled={disabled}
        className="absolute inset-e-1 top-1/2 h-6 w-6 -translate-y-1/2 rounded-md text-muted-foreground"
        onClick={() => setShowPassword((prev) => !prev)}
      >
        {showPassword ? <HiOutlineEye size={18} /> : <HiOutlineEyeSlash size={18} />}
        <span className="sr-only">{showPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'}</span>
      </Button>
    </div>
  );
};
