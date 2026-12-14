import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { Alert, AlertDescription, AlertTitle } from '../../ui/shadcn/alert';
import { usePendingSubmit } from '@/hooks/usePendingSubmit';
import { SubmitButton } from '../../ui/buttons/SubmitButton';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '../../ui/shadcn/form';
import { Input } from '../../ui/shadcn/input';
import { PasswordInput } from '../../ui/shadcn/password-input';

const emailFormSchema = z.object({
  email: z.email('Escribe un correo válido, como nombre@empresa.mx.'),
  password: z.string().min(1, 'Escribe tu contraseña actual.'),
});

type TEmailFormValues = z.infer<typeof emailFormSchema>;

type TEmailFormProps = {
  currentEmail: string;
  pendingEmail?: string;
};

// Cuenta (AccountForm de la referencia): cambiar el correo con el que entras.
export const EmailForm = ({ currentEmail, pendingEmail }: TEmailFormProps) => {
  const { pending, wrap } = usePendingSubmit();
  const form = useForm<TEmailFormValues>({
    resolver: zodResolver(emailFormSchema),
    defaultValues: { email: '', password: '' },
    mode: 'onTouched',
  });

  const onSubmit = (data: TEmailFormValues) => {
    toast.success('Te mandamos un enlace al correo nuevo', { description: `Ábrelo en ${data.email} para confirmar el cambio.` });
    form.reset();
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(wrap(onSubmit))} className="space-y-8">
        <FormItem>
          <FormLabel>Correo actual</FormLabel>
          <Input value={currentEmail} disabled readOnly />
          <FormDescription>Con él entras a Jormenda y te llegan los avisos.</FormDescription>
        </FormItem>
        {pendingEmail && (
          <Alert>
            <AlertTitle>Pendiente de confirmar: {pendingEmail}</AlertTitle>
            <AlertDescription>Abre el enlace que te mandamos a ese correo. Vence en 24 horas.</AlertDescription>
          </Alert>
        )}
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Correo nuevo</FormLabel>
              <FormControl>
                <Input type="email" inputMode="email" autoComplete="email" placeholder="nombre@tuempresa.mx" {...field} />
              </FormControl>
              <FormDescription>Te mandamos un enlace para confirmarlo. Mientras, sigues entrando con el actual.</FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Contraseña actual</FormLabel>
              <FormControl>
                <PasswordInput autoComplete="current-password" placeholder="Para confirmar que eres tú" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <SubmitButton pending={pending} pendingLabel="Enviando…">Enviar enlace</SubmitButton>
      </form>
    </Form>
  );
};
