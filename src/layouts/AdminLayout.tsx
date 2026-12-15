import { Outlet } from 'react-router';
import { HiOutlineKey, HiOutlineSwatch, HiOutlineUserCircle } from 'react-icons/hi2';
import { DashboardShell } from '@/components/dashboard/layout/DashboardShell';
import { PreviewMenu } from '@/components/dashboard/layout/PreviewMenu';
import { ADMIN_NAV } from '@/components/dashboard/layout/navigation';
import { useDashboardFont } from '@/hooks/useDashboardFont';
import { ADMIN_USER } from '@/utils/data/admin';

// Panel interno mínimo del administrador.
export const AdminLayout = () => {
  useDashboardFont();

  return (
    <>
      <DashboardShell
        nav={ADMIN_NAV}
        context={{ name: 'Jormenda', detail: 'Administración', initials: 'J', brand: true }}
        user={{
          name: ADMIN_USER.name,
          email: ADMIN_USER.email,
          initials: ADMIN_USER.initials,
          links: [
            { title: 'Mi cuenta', url: '/admin/mi-cuenta', icon: HiOutlineUserCircle },
            { title: 'Contraseña', url: '/admin/mi-cuenta/contrasena', icon: HiOutlineKey },
            { title: 'Apariencia', url: '/admin/mi-cuenta/apariencia', icon: HiOutlineSwatch },
          ],
          logoutUrl: '/admin/iniciar-sesion',
        }}
      >
        <Outlet />
      </DashboardShell>
      <PreviewMenu />
    </>
  );
};
