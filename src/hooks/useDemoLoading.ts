import { useEffect, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router';

// Modo demo de carga: con ?cargando=1 la pantalla muestra sus esqueletos ~2 s antes del contenido.
// Sin el parámetro no hay espera: lo que tarda menos de 1 s no lleva indicador.
export const useDemoLoading = (duration = 2000) => {
  const [params] = useSearchParams();
  const { key } = useLocation();
  const demo = params.get('cargando') === '1';
  const [loadedKey, setLoadedKey] = useState<string | null>(null);

  useEffect(() => {
    if (!demo) return;
    const timer = window.setTimeout(() => setLoadedKey(key), duration);
    return () => window.clearTimeout(timer);
  }, [demo, duration, key]);

  return demo && loadedKey !== key;
};
