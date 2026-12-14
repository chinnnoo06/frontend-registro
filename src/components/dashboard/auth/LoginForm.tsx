import { useState } from 'react';
import { Link } from 'react-router';
import { HiOutlineArrowRight, HiOutlineBuildingOffice2, HiOutlineEnvelope, HiOutlineLockClosed, HiOutlineUser, HiOutlineWrenchScrewdriver } from 'react-icons/hi2';
import { usePendingSubmit } from '@/hooks/usePendingSubmit';
import { ActionButton } from '../ui/buttons/ActionButton';
import { BUTTON_ICON } from '../ui/buttons/styles';
import { Notice } from '../ui/Notice';
import { TextField } from '../ui/form/TextField';
import { RoleTabs } from './RoleTabs';

type TRole = 'owner' | 'worker';

type TLoginFormProps = {
  /** Estado de ejemplo: credenciales incorrectas o correo sin verificar. */
  demoState?: 'error' | 'verify';
};

const ROLES = [
  { value: 'owner' as const, label: 'Soy dueño', icon: HiOutlineBuildingOffice2 },
  { value: 'worker' as const, label: 'Soy trabajador', icon: HiOutlineWrenchScrewdriver },
];

// Inicio de sesión con pestañas. El dueño entra con correo; el trabajador, con el usuario que le dio su patrón.
export const LoginForm = ({ demoState }: TLoginFormProps) => {
  const { pending, wrap } = usePendingSubmit();
  const [role, setRole] = useState<TRole>('owner');
  const isOwner = role === 'owner';

  return (
    <>
      <RoleTabs value={role} options={ROLES} onChange={setRole} />

      {demoState === 'error' && (
        <Notice title="Correo o contraseña incorrectos" className="mb-5">
          Revisa cómo los escribiste. Si no recuerdas tu contraseña, puedes recuperarla.
        </Notice>
      )}
      {demoState === 'verify' && (
        <Notice title="Verifica tu correo: te reenviamos el enlace" tone="neutral" className="mb-5">
          Abre el correo que te mandamos a laura@transportesdelbajio.mx para confirmar tu cuenta y vuelve a entrar.
        </Notice>
      )}

      <form
        className="space-y-5"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          wrap(() => undefined)(undefined);
        }}
      >
        {isOwner ? (
          <TextField
            key="owner"
            label="Correo"
            size="lg"
            type="email"
            name="email"
            autoComplete="username"
            placeholder="nombre@tuempresa.mx"
            icon={<HiOutlineEnvelope className="size-4.5" />}
            error={demoState === 'error' ? ' ' : undefined}
          />
        ) : (
          <TextField
            key="worker"
            label="Usuario"
            size="lg"
            name="username"
            autoComplete="username"
            autoCapitalize="none"
            placeholder="El que te dio tu patrón, ej. hector.arriaga"
            icon={<HiOutlineUser className="size-4.5" />}
          />
        )}
        <TextField
          label="Contraseña"
          size="lg"
          type="password"
          name="password"
          autoComplete="current-password"
          placeholder="Escribe tu contraseña"
          icon={<HiOutlineLockClosed className="size-4.5" />}
          error={demoState === 'error' && isOwner ? ' ' : undefined}
          labelExtra={
            isOwner ? (
              <Link to="/olvide-mi-contrasena" className="text-sm font-semibold text-red-stamp underline-offset-4 hover:underline">
                ¿La olvidaste?
              </Link>
            ) : undefined
          }
        />
        {!isOwner && (
          <p className="rounded-lg bg-paper px-2.5 py-2.5 text-xs leading-relaxed text-muted-foreground">
            Si olvidaste tu contraseña, pídele un enlace nuevo a tu patrón.
          </p>
        )}
        <ActionButton type="submit" size="lg" width="full" loading={pending} loadingText="Entrando…">
          Iniciar sesión
          <HiOutlineArrowRight className={BUTTON_ICON} aria-hidden />
        </ActionButton>
      </form>
    </>
  );
};
