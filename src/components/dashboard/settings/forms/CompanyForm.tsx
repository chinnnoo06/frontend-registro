import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { z } from 'zod';
import { INDUSTRIES, MEXICAN_STATES, TIME_ZONES } from '@/utils/data/catalogs';
import { COMPANY } from '@/utils/data/company';
import { usePendingSubmit } from '@/hooks/usePendingSubmit';
import { SubmitButton } from '../../ui/buttons/SubmitButton';
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from '../../ui/shadcn/form';
import { Input } from '../../ui/shadcn/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../ui/shadcn/select';
import { Separator } from '../../ui/shadcn/separator';
import { AvatarField } from './AvatarField';

const companyFormSchema = z.object({
  tradeName: z.string().trim().min(2, 'Escribe el nombre con el que te conocen.').max(80, 'Usa como máximo 80 caracteres.'),
  industry: z.string().min(1, 'Elige el giro de tu negocio.'),
  address: z.string().trim().min(10, 'Escribe calle, número, colonia, código postal y ciudad.').max(250, 'Usa como máximo 250 caracteres.'),
  state: z.string().min(1, 'Elige el estado.'),
  timeZone: z.string().min(1, 'Elige la zona horaria.'),
});

type TCompanyFormValues = z.infer<typeof companyFormSchema>;

type TSelectName = 'industry' | 'state' | 'timeZone';

const SELECTS: { name: TSelectName; label: string; options: readonly string[]; description?: string }[] = [
  { name: 'industry', label: 'Giro', options: INDUSTRIES, description: 'Activa los avisos propios de tu giro (p. ej. horas de manejo en transporte).' },
  { name: 'state', label: 'Estado', options: MEXICAN_STATES },
  { name: 'timeZone', label: 'Zona horaria', options: TIME_ZONES, description: 'Con ella se registra la hora de cada marca.' },
];

type TCompanyFormProps = {
  readOnly: boolean;
};

// Datos de la empresa: logo y datos editables arriba; los legales, solo de consulta, al final.
export const CompanyForm = ({ readOnly }: TCompanyFormProps) => {
  const { pending, wrap } = usePendingSubmit();
  const form = useForm<TCompanyFormValues>({
    resolver: zodResolver(companyFormSchema),
    defaultValues: { tradeName: COMPANY.tradeName, industry: COMPANY.industry, address: COMPANY.address, state: COMPANY.state, timeZone: COMPANY.timeZone },
    mode: 'onTouched',
  });

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(wrap(() => toast.success('Guardamos los datos de tu empresa')))} className="space-y-8">
        <fieldset disabled={readOnly} className="space-y-8">
          <AvatarField label="Logo" initials={COMPANY.initials} square description="JPG, PNG o WebP. Sin logo mostramos las iniciales." disabled={readOnly} />
          <FormField
            control={form.control}
            name="tradeName"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Nombre comercial</FormLabel>
                <FormControl>
                  <Input autoComplete="organization" {...field} />
                </FormControl>
                <FormDescription>Como te conoce tu gente. Aparece en la app y en el corte semanal.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="address"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Domicilio</FormLabel>
                <FormControl>
                  <Input autoComplete="street-address" {...field} />
                </FormControl>
                <FormDescription>Calle, número, colonia, código postal y ciudad.</FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          {SELECTS.map((select) => (
            <FormField
              key={select.name}
              control={form.control}
              name={select.name}
              render={({ field }) => (
                <FormItem>
                  <FormLabel>{select.label}</FormLabel>
                  <Select onValueChange={field.onChange} value={field.value} disabled={readOnly}>
                    <FormControl>
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Elige una opción" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      {select.options.map((option) => (
                        <SelectItem key={option} value={option}>{option}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {select.description && <FormDescription>{select.description}</FormDescription>}
                  <FormMessage />
                </FormItem>
              )}
            />
          ))}
          <SubmitButton pending={pending} disabled={readOnly}>Guardar cambios</SubmitButton>
        </fieldset>

        <Separator />

        <div className="space-y-8">
          {[
            { label: 'Tipo de persona', value: COMPANY.personType },
            { label: 'Razón social', value: COMPANY.legalName },
            { label: 'RFC', value: COMPANY.rfc },
          ].map((item) => (
            <FormItem key={item.label}>
              <FormLabel>{item.label}</FormLabel>
              <Input value={item.value} disabled readOnly />
            </FormItem>
          ))}
          <p className="text-sm text-muted-foreground">
            Los datos legales se registraron al dar de alta tu empresa. Para cambiarlos,{' '}
            <a href="https://wa.me/" target="_blank" rel="noopener noreferrer" className="underline underline-offset-4 hover:text-foreground">
              escríbenos por WhatsApp
            </a>
            .
          </p>
        </div>
      </form>
    </Form>
  );
};
