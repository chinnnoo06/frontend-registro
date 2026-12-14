import { ForgotPasswordForm } from '@/components/dashboard/auth/ForgotPasswordForm';

// /admin/olvide-mi-contrasena
export const AdminForgotPasswordPage = () => <ForgotPasswordForm loginHref="/admin/iniciar-sesion" placeholder="admin@jormenda.com" />;
