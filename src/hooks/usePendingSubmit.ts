import { useState } from 'react';

// Envío de ejemplo con espera: el botón muestra su spinner unos instantes antes de confirmar.
// Lo que tarda menos de 1 s no necesita más indicador que el del botón (guía de carga).
export const usePendingSubmit = (delay = 900) => {
  const [pending, setPending] = useState(false);

  const wrap =
    <T,>(done: (values: T) => void) =>
    (values: T) => {
      setPending(true);
      window.setTimeout(() => {
        setPending(false);
        done(values);
      }, delay);
    };

  return { pending, wrap };
};
