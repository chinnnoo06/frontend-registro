import { ErrorScreen } from '@/components/dashboard/errors/ErrorScreen';

// /error/503 — mantenimiento programado.
export const MaintenancePage = () => (
  <ErrorScreen code="503" title="Estamos dando mantenimiento" hideBack primary={{ label: 'Intentar de nuevo', href: '/iniciar-sesion' }}>
    Volvemos en unos minutos. Las marcas que hagas sin conexión desde la app se guardan y se envían al volver.
  </ErrorScreen>
);
