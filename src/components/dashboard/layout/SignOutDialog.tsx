import { useNavigate } from 'react-router';
import { toast } from 'sonner';
import { ConfirmDialog } from '../ui/ConfirmDialog';

type TSignOutDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  logoutUrl: string;
};

// Confirmación de «Cerrar sesión» (SignOutDialog de la referencia).
export const SignOutDialog = ({ open, onOpenChange, logoutUrl }: TSignOutDialogProps) => {
  const navigate = useNavigate();

  return (
    <ConfirmDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Cerrar sesión"
      desc="¿Seguro que quieres cerrar sesión? Para volver a entrar necesitarás tu correo o usuario y tu contraseña."
      confirmText="Cerrar sesión"
      destructive
      className="sm:max-w-sm"
      handleConfirm={() => {
        onOpenChange(false);
        toast.success('Cerraste sesión');
        navigate(logoutUrl, { replace: true });
      }}
    />
  );
};
