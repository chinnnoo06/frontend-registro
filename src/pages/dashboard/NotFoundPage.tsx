import { HiOutlineMapPin } from 'react-icons/hi2';
import { ErrorScreen } from '@/components/dashboard/errors/ErrorScreen';

type TNotFoundPageProps = {
  /** Dentro de un panel (sin logo ni pantalla completa). */
  embedded?: boolean;
};

// 404: página no encontrada.
export const NotFoundPage = ({ embedded = false }: TNotFoundPageProps) => (
  <ErrorScreen icon={<HiOutlineMapPin />} steps={["Revisa que el enlace esté bien escrito.", "Regresa a la pantalla anterior.", "Si te lo mandaron por WhatsApp, pide que te lo reenvíen."]} code="404" title="No encontramos esta página" embedded={embedded}>
    Puede que el enlace esté mal escrito o que la página ya no exista. Regresa a donde estabas o entra de nuevo.
  </ErrorScreen>
);
