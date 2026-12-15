import { HiOutlineServerStack } from 'react-icons/hi2';
import { ErrorScreen } from '@/components/dashboard/errors/ErrorScreen';

// /error/500 — algo falló de nuestro lado (también se muestra si una pantalla se rompe).
export const ServerErrorPage = () => (
  <ErrorScreen icon={<HiOutlineServerStack />} steps={["Espera un minuto e intenta de nuevo.", "Tus marcas ya guardadas no se pierden.", "Si sigue pasando, escríbenos por WhatsApp."]} code="500" title="Algo falló de nuestro lado">
    No es tu culpa y tus marcas están a salvo. Intenta de nuevo en un momento; si sigue pasando, escríbenos por WhatsApp.
  </ErrorScreen>
);
