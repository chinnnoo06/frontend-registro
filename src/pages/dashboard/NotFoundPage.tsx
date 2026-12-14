import { HiOutlineMapPin } from 'react-icons/hi2';
import { Logo } from '@/components/dashboard/layout/Logo';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { SectionTitle } from '@/components/dashboard/ui/SectionTitle';

type TNotFoundPageProps = {
  /** Dentro de un panel (sin logo ni pantalla completa). */
  embedded?: boolean;
};

// 404: página no encontrada.
export const NotFoundPage = ({ embedded = false }: TNotFoundPageProps) => (
  <div className={`flex flex-col items-center justify-center px-5 text-center ${embedded ? 'py-20' : 'min-h-dvh bg-paper font-fira text-ink'}`}>
    {!embedded && <Logo className="mb-15" />}
    <span className="grid size-15 place-items-center rounded-full bg-bone text-lead">
      <HiOutlineMapPin className="size-7 lg:size-7" aria-hidden />
    </span>
    <p className="mt-5 text-sm font-semibold text-red-stamp tabular-nums lg:text-sm">404</p>
    <SectionTitle className="mt-1">No encontramos esta página</SectionTitle>
    <p className="mt-2.5 max-w-sm text-sm text-lead lg:text-base">Puede que el enlace esté mal escrito o que la página ya no exista.</p>
    <LinkButton href="/iniciar-sesion" size="lg" className="mt-10">Ir a iniciar sesión</LinkButton>
  </div>
);
