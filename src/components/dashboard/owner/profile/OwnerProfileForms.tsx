import { OWNER } from '@/utils/data/company';
import { PASSWORD_HELP } from '@/utils/data/catalogs';
import { useFakeSubmit } from '@/hooks/useFakeSubmit';
import { ContentSection } from '../../settings/ContentSection';
import { SubmitButton } from '../../ui/buttons/SubmitButton';
import { ImageField } from '../../ui/form/ImageField';
import { TextField } from '../../ui/form/TextField';
import { Notice } from '../../ui/Notice';

type TOwnerProfileFormsProps = {
  /** Correo pendiente de confirmar (si lo hay). */
  pendingEmail?: string;
};

// Mi perfil: datos, cambiar correo y cambiar contraseña (secciones de ajustes de la referencia).
export const OwnerProfileForms = ({ pendingEmail }: TOwnerProfileFormsProps) => {
  const data = useFakeSubmit('Guardamos tus datos');
  const email = useFakeSubmit('Te mandamos un enlace al correo nuevo', 'Ábrelo para confirmar el cambio.');
  const password = useFakeSubmit('Cambiamos tu contraseña');

  return (
    <>
      <ContentSection title="Tus datos" description="Así te ve tu gente en la app y en los registros.">
        <form noValidate onSubmit={data.onSubmit} className="space-y-8">
          <ImageField label="Foto" initials={OWNER.initials} canRemove optional help="JPG, PNG o WebP, hasta 2 MB." />
          <TextField label="Nombre completo" autoComplete="name" defaultValue={OWNER.name} help="Tu nombre y apellidos, como aparecen en tu identificación." />
          <TextField label="Teléfono" type="tel" inputMode="tel" autoComplete="tel-national" defaultValue={OWNER.phone} help="10 dígitos. Lo usamos solo para avisos del servicio." />
          <SubmitButton pending={data.pending}>Guardar datos</SubmitButton>
        </form>
      </ContentSection>

      <ContentSection title="Correo" description="Con él entras a Jormenda. Te mandamos un enlace al correo nuevo para confirmarlo.">
        <form noValidate onSubmit={email.onSubmit} className="space-y-8">
          <TextField label="Correo actual" type="email" defaultValue={OWNER.email} readOnly />
          {pendingEmail && <Notice title={`Pendiente de confirmar: ${pendingEmail}`}>Abre el enlace que te mandamos a ese correo. Vence en 24 horas.</Notice>}
          <TextField label="Correo nuevo" type="email" inputMode="email" autoComplete="email" placeholder="nombre@tuempresa.mx" />
          <TextField label="Tu contraseña actual" type="password" autoComplete="current-password" help="Para confirmar que eres tú." />
          <SubmitButton pending={email.pending} pendingLabel="Enviando…">Enviar enlace</SubmitButton>
        </form>
      </ContentSection>

      <ContentSection title="Contraseña" description="Cámbiala si crees que alguien más la conoce.">
        <form noValidate onSubmit={password.onSubmit} className="space-y-8">
          <TextField label="Contraseña actual" type="password" autoComplete="current-password" />
          <TextField label="Contraseña nueva" type="password" autoComplete="new-password" minLength={8} maxLength={72} help={PASSWORD_HELP} />
          <TextField label="Repite la contraseña nueva" type="password" autoComplete="new-password" />
          <SubmitButton pending={password.pending} pendingLabel="Cambiando…">Cambiar contraseña</SubmitButton>
        </form>
      </ContentSection>
    </>
  );
};
