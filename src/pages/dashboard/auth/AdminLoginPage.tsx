import { AdminLoginForm } from '@/components/dashboard/auth/AdminLoginForm';
import { AuthHeading } from '@/components/dashboard/auth/AuthHeading';
import { SectionLabel } from '@/components/dashboard/ui/SectionLabel';

// /admin/iniciar-sesion
export const AdminLoginPage = () => (
  <>
    <AuthHeading title="Administración" before={<SectionLabel variant="primary" className="mb-2.5">Acceso interno</SectionLabel>}>
      Entra con tu correo de administrador.
    </AuthHeading>
    <AdminLoginForm />
  </>
);
