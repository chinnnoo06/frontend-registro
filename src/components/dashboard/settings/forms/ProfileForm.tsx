import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { maskPhone, PHONE_MESSAGE, PHONE_PATTERN } from '@/utils/masks';
import { usePendingSubmit } from '@/hooks/usePendingSubmit';
import { SubmitButton } from '../../ui/buttons/SubmitButton';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '../../ui/shadcn/form';
import { Input } from '../../ui/shadcn/input';
import { AvatarField } from './AvatarField';

const profileFormSchema = z.object({
  name: z.string().trim().min(3, 'Escribe tu nombre y apellidos.').max(80, 'Usa como máximo 80 caracteres.'),
  phone: z.string().regex(PHONE_PATTERN, PHONE_MESSAGE),
});

type TProfileFormValues = z.infer<typeof profileFormSchema>;

type TProfileFormProps = {
  name: string;
  phone: string;
  initials: string;
  /** Sin teléfono (cuenta del admin). */
  hidePhone?: boolean;
};

// Perfil (ProfileForm de la referencia): foto, nombre y teléfono.
export const ProfileForm = ({ name, phone, initials, hidePhone = false }: TProfileFormProps) => {
  const { pending, wrap } = usePendingSubmit();
  const form = useForm<TProfileFormValues>({
    resolver: zodResolver(hidePhone ? profileFormSchema.pick({ name: true }) : profileFormSchema) as never,
    defaultValues: { name, phone },
    mode: 'onTouched',
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(wrap(() => toast.success('Actualizamos tu perfil')))} className="space-y-8">
        <AvatarField label="Foto" initials={initials} description="JPG, PNG o WebP, hasta 2 MB. Tu gente la ve en la app." />
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Nombre completo</FormLabel>
              <FormControl>
                <Input autoComplete="name" placeholder="Laura Hernández" {...field} />
              </FormControl>
              <FormDescription>Así apareces en los registros y en la app de tu gente.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        {!hidePhone && (
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Teléfono</FormLabel>
                <FormControl>
                  <Input type="tel" inputMode="tel" autoComplete="tel-national" placeholder="477 318 9902" {...field} onChange={(event) => field.onChange(maskPhone(event.target.value))} />
                </FormControl>
                <FormDescription>10 dígitos. Lo usamos solo para avisos del servicio.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
        )}
        <SubmitButton pending={pending}>Actualizar perfil</SubmitButton>
      </form>
    </Form>
  );
};
