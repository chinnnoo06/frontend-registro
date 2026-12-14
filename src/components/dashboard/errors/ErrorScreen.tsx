import type { ReactNode } from 'react';
import { useNavigate } from 'react-router';
import { Logo } from '@/components/dashboard/layout/Logo';
import { Button } from '@/components/dashboard/ui/shadcn/button';
import { useDashboardFont } from '@/hooks/useDashboardFont';
import { cn } from '@/utils/cn';
import { FADE_UP } from '@/utils/motion/variants';

type TErrorScreenProps = {
  code: string;
  title: string;
  /** Qué pasó y qué puede hacer la persona. */
  children: ReactNode;
  /** Acción principal (por defecto, ir a iniciar sesión). */
  primary?: { label: string; href: string };
  /** Sin «Regresar» (p. ej. mantenimiento). */
  hideBack?: boolean;
  /** Dentro de un panel (sin logo ni pantalla completa). */
  embedded?: boolean;
};

// Pantalla de error (401, 403, 404, 500, 503) con la estructura de la referencia y la identidad de Jormenda.
export const ErrorScreen = ({ code, title, children, primary = { label: 'Ir a iniciar sesión', href: '/iniciar-sesion' }, hideBack = false, embedded = false }: TErrorScreenProps) => {
  useDashboardFont();
  const navigate = useNavigate();

  return (
    <div className={cn('flex flex-col items-center justify-center gap-2 px-4 text-center', embedded ? 'py-20' : 'min-h-svh bg-background', FADE_UP)}>
      {!embedded && (
        <div className="absolute top-6 left-6">
          <Logo />
        </div>
      )}
      <p className="cifra text-[7rem] leading-tight font-bold text-primary">{code}</p>
      <h1 className="text-xl font-semibold">{title}</h1>
      <div className="max-w-md text-muted-foreground">{children}</div>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        {!hideBack && (
          <Button variant="outline" onClick={() => navigate(-1)}>
            Regresar
          </Button>
        )}
        <Button onClick={() => navigate(primary.href)}>{primary.label}</Button>
      </div>
    </div>
  );
};
