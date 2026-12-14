import { HiOutlineArrowDownTray, HiOutlineArrowRightOnRectangle } from 'react-icons/hi2';
import { WorkerPageTitle } from '@/components/dashboard/layout/WorkerPageTitle';
import { ActionButton } from '@/components/dashboard/ui/buttons/ActionButton';
import { LinkButton } from '@/components/dashboard/ui/buttons/LinkButton';
import { BUTTON_ICON } from '@/components/dashboard/ui/buttons/styles';
import { WorkerProfileCard } from '@/components/dashboard/worker/profile/WorkerProfileCard';
import { DEMO_WORKER_ID, WORKERS } from '@/utils/data/workers';

// /trabajador/perfil — solo lectura. Sin «Cambiar contraseña»: el patrón le genera un enlace nuevo.
export const WorkerProfilePage = () => {
  const worker = WORKERS.find((item) => item.id === DEMO_WORKER_ID) ?? WORKERS[0];

  return (
    <>
      <WorkerPageTitle>Mi perfil</WorkerPageTitle>
      <WorkerProfileCard worker={worker} />
      <p className="mt-5 text-sm text-lead lg:text-sm">Aceptaste el aviso de privacidad, versión 1.0, el 2 ene 2027.</p>
      <div className="mt-5 space-y-2.5">
        <ActionButton variant="outline" size="lg" width="full"><HiOutlineArrowDownTray className={BUTTON_ICON} aria-hidden /> Instala Jormenda</ActionButton>
        <LinkButton href="/iniciar-sesion" variant="ghost" size="lg" width="full"><HiOutlineArrowRightOnRectangle className={BUTTON_ICON} aria-hidden /> Cerrar sesión</LinkButton>
      </div>
    </>
  );
};
