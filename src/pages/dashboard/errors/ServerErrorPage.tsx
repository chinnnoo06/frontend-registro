import { ErrorScreen } from '@/components/dashboard/errors/ErrorScreen';

// /error/500 — algo falló de nuestro lado (también se muestra si una pantalla se rompe).
export const ServerErrorPage = () => (
  <ErrorScreen code="500" title="Algo falló de nuestro lado">
    No es tu culpa y tus marcas están a salvo. Intenta de nuevo en un momento; si sigue pasando, escríbenos por WhatsApp.
  </ErrorScreen>
);
