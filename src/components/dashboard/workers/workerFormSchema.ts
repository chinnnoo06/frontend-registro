import { PHONE_MESSAGE, PHONE_PATTERN } from '@/utils/masks';
import { z } from 'zod';

// Reglas del formulario de alta y edición de un trabajador (los mensajes se muestran en ámbar).
export const workerFormSchema = z.object({
  name: z.string().trim().min(3, 'Escribe su nombre completo.'),
  birthDate: z.string().min(1, 'Elige su fecha de nacimiento.'),
  phone: z.string().trim().regex(PHONE_PATTERN, PHONE_MESSAGE),
  email: z.union([z.literal(''), z.email('Revisa el correo.')]),
  username: z.string().trim().regex(/^[a-z0-9._]{3,}$/, 'Usa solo minúsculas, números, punto o guion bajo.'),
  employeeNumber: z.string().trim().min(1, 'Escribe su número de empleado.'),
  position: z.string().trim().min(2, 'Escribe su puesto.'),
  startDate: z.string().min(1, 'Elige su fecha de alta.'),
  start: z.string(),
  end: z.string(),
  restDay: z.string().min(1, 'Elige su día de descanso.'),
  condition: z.string(),
});

export type TWorkerFormValues = z.infer<typeof workerFormSchema>;
