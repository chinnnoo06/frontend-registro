import { useState, type FormEvent } from 'react';
import { toast } from 'sonner';

// Envío de ejemplo (sin backend): el botón muestra «Guardando…» unos instantes y luego un toast con el resultado.
export const useFakeSubmit = (message: string, description?: string, delay = 900) => {
  const [pending, setPending] = useState(false);

  const run = (after?: () => void) => {
    setPending(true);
    window.setTimeout(() => {
      setPending(false);
      toast.success(message, { description });
      after?.();
    }, delay);
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    run();
  };

  return { pending, run, onSubmit };
};
