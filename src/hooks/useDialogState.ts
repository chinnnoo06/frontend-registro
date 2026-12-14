import { useState } from 'react';

// Qué diálogo está abierto en una pantalla (p. ej. 'approve' | 'reject'). Volver a pedir el mismo lo cierra.
export const useDialogState = <T extends string | boolean>(initialState: T | null = null) => {
  const [open, setOpenState] = useState<T | null>(initialState);
  const setOpen = (value: T | null) => setOpenState((previous) => (previous === value ? null : value));
  return [open, setOpen] as const;
};
