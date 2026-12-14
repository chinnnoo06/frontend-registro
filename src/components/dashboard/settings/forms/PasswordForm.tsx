import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { usePendingSubmit } from '@/hooks/usePendingSubmit';
import { SubmitButton } from '../../ui/buttons/SubmitButton';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '../../ui/shadcn/form';
import { PasswordInput } from '../../ui/shadcn/password-input';

const passwordFormSchema = z
  .object({
    current: z.string().min(1, 'Escribe tu contraseña actual.'),
    password: z.string().min(8, 'Usa al menos 8 caracteres.').max(72, 'Usa como máximo 72 caracteres.'),
    confirm: z.string(),
  })
  .refine((data) => data.password === data.confirm, { message: 'Las contraseñas no coinciden.', path: ['confirm'] });

type TPasswordFormValues = z.infer<typeof passwordFormSchema>;

// Contraseña: actual, nueva y confirmación.
export const PasswordForm = () => {
  const { pending, wrap } = usePendingSubmit();
  const form = useForm<TPasswordFormValues>({
    resolver: zodResolver(passwordFormSchema),
    defaultValues: { current: '', password: '', confirm: '' },
    mode: 'onTouched',
  });

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(
          wrap(() => {
            toast.success('Cambiamos tu contraseña');
            form.reset();
          }),
        )}
        className="space-y-8"
      >
        <FormField
          control={form.control}
          name="current"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contraseña actual</FormLabel>
              <FormControl>
                <PasswordInput autoComplete="current-password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contraseña nueva</FormLabel>
              <FormControl>
                <PasswordInput autoComplete="new-password" {...field} />
              </FormControl>
              <FormDescription>De 8 a 72 caracteres. Usa una que no uses en otro lado.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="confirm"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Repite la contraseña nueva</FormLabel>
              <FormControl>
                <PasswordInput autoComplete="new-password" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <SubmitButton pending={pending} pendingLabel="Cambiando…">Cambiar contraseña</SubmitButton>
      </form>
    </Form>
  );
};
