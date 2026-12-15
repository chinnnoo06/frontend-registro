import { useState } from 'react';
import { toast } from 'sonner';

// Descarga de ejemplo (fase de diseño): el botón muestra «Generando…» unos instantes y luego avisa
// «Listo, se descargó …». La descarga real la conecta la fase de lógica.
export const useSimulatedDownload = (delay = 1400) => {
  const [pending, setPending] = useState(false);

  const download = (fileName: string, onDone?: () => void) => {
    setPending(true);
    window.setTimeout(() => {
      setPending(false);
      toast.success(`Listo, se descargó ${fileName}`);
      onDone?.();
    }, delay);
  };

  return { pending, download };
};
