import { useState } from 'react';
import { Outlet } from 'react-router';
import { PreviewMenu } from '@/components/dashboard/layout/PreviewMenu';
import { Sidebar } from '@/components/dashboard/layout/Sidebar';
import { TopBar } from '@/components/dashboard/layout/TopBar';
import { UserMenu } from '@/components/dashboard/layout/UserMenu';
import { ADMIN_NAV } from '@/components/dashboard/layout/navigation';
import { ADMIN_USER } from '@/utils/data/admin';

// Panel interno mínimo del administrador.
export const AdminLayout = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="flex min-h-dvh bg-paper font-fira text-ink">
      <Sidebar
        groups={ADMIN_NAV}
        homeHref="/admin/empresas"
        context={{ initials: 'J', title: 'Jormenda', subtitle: 'Administración' }}
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        footer={<UserMenu name={ADMIN_USER.name} detail={ADMIN_USER.email} initials={ADMIN_USER.initials} profileHref="/admin/mi-cuenta" logoutHref="/admin/iniciar-sesion" />}
      />
      <div className="min-w-0 flex-1">
        <TopBar groups={ADMIN_NAV} section="Administración" homeHref="/admin/empresas" onOpenMenu={() => setMenuOpen(true)} />
        <main>
          <Outlet />
        </main>
      </div>
      <PreviewMenu />
    </div>
  );
};
