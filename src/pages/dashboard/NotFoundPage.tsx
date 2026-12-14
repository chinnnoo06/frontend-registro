import { ErrorScreen } from '@/components/dashboard/errors/ErrorScreen';

type TNotFoundPageProps = {
  /** Dentro de un panel (sin logo ni pantalla completa). */
  embedded?: boolean;
};

// 404: página no encontrada.
export const NotFoundPage = ({ embedded = false }: TNotFoundPageProps) => (
  <ErrorScreen code="404" title="No encontramos esta página" embedded={embedded}>
    Puede que el enlace esté mal escrito o que la página ya no exista. Regresa a donde estabas o entra de nuevo.
  </ErrorScreen>
);
