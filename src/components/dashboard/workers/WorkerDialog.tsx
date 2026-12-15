import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import type { TWorker } from '@/types/worker';
import { WEEK_DAYS } from '@/utils/data/catalogs';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from '../ui/shadcn/alert-dialog';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/shadcn/dialog';
import { Form } from '../ui/shadcn/form';
import { RowField } from '../ui/form/RowField';
import { SubmitButton } from '../ui/buttons/SubmitButton';
import { workerFormSchema, type TWorkerFormValues } from './workerFormSchema';

type TWorkerDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Sin trabajador = alta. */
  worker?: TWorker;
  readOnly?: boolean;
  /** Al guardar un alta (para mostrar el enlace de activación). */
  onCreated?: () => void;
};

const CONDITIONS = ['Ninguna', 'Embarazo', 'Lactancia'] as const;

const EMPTY: TWorkerFormValues = {
  name: '',
  birthDate: '',
  phone: '',
  email: '',
  username: '',
  employeeNumber: '',
  position: '',
  startDate: '2027-01-11',
  start: '',
  end: '',
  restDay: '',
  condition: 'Ninguna',
};

const fromWorker = (worker: TWorker): TWorkerFormValues => ({
  name: worker.name,
  birthDate: '1985-08-22',
  phone: worker.phone,
  email: worker.email ?? '',
  username: worker.username,
  employeeNumber: worker.employeeNumber,
  position: worker.position,
  startDate: '2019-03-15',
  start: worker.schedule?.start ?? '',
  end: worker.schedule?.end ?? '',
  restDay: worker.restDay,
  condition: 'Ninguna',
});

// Alta y edición de un trabajador en un diálogo, como «Add New User» de la referencia.
// La ruta (/empresa/trabajadores/nuevo y …/editar) abre este mismo diálogo.
export const WorkerDialog = ({ open, onOpenChange, worker, readOnly = false, onCreated }: TWorkerDialogProps) => {
  const isEdit = Boolean(worker);
  const form = useForm<TWorkerFormValues>({
    resolver: zodResolver(workerFormSchema),
    defaultValues: worker ? fromWorker(worker) : EMPTY,
    // Valida al salir de cada campo y al enviar (no mientras escribe).
    mode: 'onTouched',
  });
  const [saving, setSaving] = useState(false);
  const [confirmClose, setConfirmClose] = useState(false);

  const close = () => {
    form.reset();
    onOpenChange(false);
  };

  // Con cambios sin guardar, pregunta antes de cerrar.
  const requestClose = () => (form.formState.isDirty ? setConfirmClose(true) : close());

  const onSubmit = (values: TWorkerFormValues) => {
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      save(values);
    }, 900);
  };

  const save = (values: TWorkerFormValues) => {
    if (isEdit) {
      toast.success(`Guardamos los datos de ${values.name}`, {
        description: values.start && values.end ? `Horario de ${values.start} a ${values.end}. Cualquier minuto de más cuenta como extra.` : undefined,
      });
    } else {
      toast.success(`${values.name} ya está dado de alta`);
      onCreated?.();
    }
    form.reset(values);
    onOpenChange(false);
  };

  const { control } = form;

  return (
    <>
    <Dialog open={open} onOpenChange={(state) => (state ? onOpenChange(true) : requestClose())}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader className="text-start">
          <DialogTitle>{isEdit ? 'Editar trabajador' : 'Nuevo trabajador'}</DialogTitle>
          <DialogDescription>
            {isEdit ? `Actualiza los datos de ${worker?.name} aquí. ` : 'Da de alta a un trabajador aquí; al guardar te damos su enlace de activación. '}
            Da clic en guardar cuando termines.
          </DialogDescription>
        </DialogHeader>
        <div className="h-105 max-h-[60dvh] w-[calc(100%+0.75rem)] overflow-y-auto py-1 pe-3">
          <Form {...form}>
            <form id="worker-form" noValidate onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 px-0.5">
              <fieldset disabled={readOnly} className="space-y-4">
                <RowField control={control} name="name" label="Nombre completo" placeholder="Nombre y apellidos" />
                <RowField control={control} name="birthDate" label="Nacimiento" type="date" />
                <RowField control={control} name="phone" label="Teléfono" type="tel" inputMode="tel" mask="phone" placeholder="477 318 9902" />
                <RowField control={control} name="email" label="Correo" optional type="email" inputMode="email" placeholder="nombre@correo.com" />
                <RowField control={control} name="username" label="Usuario" placeholder="hector.arriaga" />
                <RowField control={control} name="employeeNumber" label="No. de empleado" placeholder="0004" />
                <RowField control={control} name="position" label="Puesto" placeholder="Operador de reparto" />
                <RowField control={control} name="startDate" label="Fecha de alta" type="date" />
                <RowField control={control} name="start" label="Entrada" optional type="time" />
                <RowField control={control} name="end" label="Salida" optional type="time" />
                <RowField control={control} name="restDay" label="Día de descanso" options={WEEK_DAYS} placeholder="Elige el día" />
                {!isEdit && <RowField control={control} name="condition" label="Condición" options={CONDITIONS} />}
              </fieldset>
            </form>
          </Form>
        </div>
        <DialogFooter>
          <SubmitButton form="worker-form" pending={saving} disabled={readOnly} title={readOnly ? 'Tu servicio venció: solo puedes consultar y exportar.' : undefined}>
            Guardar cambios
          </SubmitButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
    <AlertDialog open={confirmClose} onOpenChange={setConfirmClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>¿Salir sin guardar?</AlertDialogTitle>
          <AlertDialogDescription>Escribiste datos que todavía no se guardan. Si sales, se pierden.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Seguir editando</AlertDialogCancel>
          <AlertDialogAction
            onClick={() => {
              setConfirmClose(false);
              close();
            }}
          >
            Salir sin guardar
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
    </>
  );
};
