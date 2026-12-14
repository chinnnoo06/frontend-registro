import { useState } from 'react';
import { toast } from 'sonner';
import type { TCompanyAction } from '@/types/company';
import { PLANS } from '@/utils/data/catalogs';
import { OptionCards } from '../ui/form/OptionCards';
import { SelectField } from '../ui/form/SelectField';
import { TextAreaField } from '../ui/form/TextAreaField';
import { TextField } from '../ui/form/TextField';
import { Button } from '../ui/shadcn/button';
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../ui/shadcn/dialog';

type TCompanyActionModalProps = {
  action: TCompanyAction | null;
  onClose: () => void;
};

const CONTENT: Record<TCompanyAction, { title: string; description: string; confirm: string; done: string; danger?: boolean }> = {
  approve: { title: 'Aprobar la empresa', description: 'Elige el plan y los meses del primer periodo. Las fechas y el monto se calculan solos.', confirm: 'Aprobar', done: 'Aprobamos la empresa. Le avisamos al dueño por correo.' },
  reject: { title: 'Rechazar la empresa', description: 'El dueño ve el motivo y puede corregir y reenviar.', confirm: 'Rechazar', done: 'Rechazamos la empresa. El dueño ya ve el motivo.', danger: true },
  suspend: { title: 'Suspender la empresa', description: 'Nadie de la empresa podrá usar Jormenda. Los registros se conservan.', confirm: 'Suspender', done: 'Suspendimos la empresa.', danger: true },
  reactivate: { title: 'Reactivar la empresa', description: 'El dueño y su gente vuelven a entrar de inmediato.', confirm: 'Reactivar', done: 'Reactivamos la empresa.' },
  rename: { title: 'Cambiar la razón social', description: 'El cambio queda en la bitácora con su motivo.', confirm: 'Guardar cambio', done: 'Cambiamos la razón social.' },
  period: { title: 'Registrar periodo', description: 'Las fechas y el monto se calculan solos a partir del plan y los meses.', confirm: 'Registrar periodo', done: 'Registramos el periodo.' },
  void: { title: 'Anular el último periodo', description: 'El periodo queda marcado como anulado; no se borra.', confirm: 'Anular periodo', done: 'Anulamos el periodo.', danger: true },
  note: { title: 'Editar la nota del periodo', description: 'Solo la ven los administradores.', confirm: 'Guardar nota', done: 'Guardamos la nota.' },
};

const PLAN_OPTIONS = PLANS.map((plan) => `${plan.name} · hasta ${plan.workers} · ${plan.price} al mes`);
const MONTHS = Array.from({ length: 36 }, (_, index) => `${index + 1} ${index ? 'meses' : 'mes'}`);
const NEEDS_REASON: TCompanyAction[] = ['reject', 'suspend', 'rename', 'void'];

// Acciones del detalle de una empresa, en un diálogo como «Invite User» de la referencia.
export const CompanyActionModal = ({ action, onClose }: TCompanyActionModalProps) => {
  const [reason, setReason] = useState('');
  const [tried, setTried] = useState(false);

  if (!action) return null;
  const { title, description, confirm, done, danger } = CONTENT[action];
  const needsReason = NEEDS_REASON.includes(action);
  const reasonError = needsReason && tried && !reason.trim() ? 'Escribe el motivo; queda en la bitácora de la empresa.' : undefined;

  const close = () => {
    setReason('');
    setTried(false);
    onClose();
  };

  return (
    <Dialog open onOpenChange={(open) => !open && close()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader className="text-start">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <form
          id="company-action-form"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            setTried(true);
            if (needsReason && !reason.trim()) return;
            toast.success(done);
            close();
          }}
          className="space-y-4"
        >
          {action === 'period' && <OptionCards legend="Tipo" name="periodKind" options={[{ value: 'renewal', title: 'Renovación' }, { value: 'change', title: 'Cambio de plan' }]} />}
          {(action === 'approve' || action === 'period') && (
            <>
              <SelectField label="Plan" options={PLAN_OPTIONS} defaultValue={PLAN_OPTIONS[1]} />
              <SelectField label="Meses" options={MONTHS} defaultValue={MONTHS[0]} help="De 1 a 36." />
            </>
          )}
          {action === 'rename' && <TextField label="Razón social nueva" defaultValue="Transportes Hernández del Bajío, S.A. de C.V." />}
          {action === 'note' && <TextAreaField label="Nota" defaultValue="Pasó de 10 a 14 trabajadores." className="[&_textarea]:resize-none" />}
          {needsReason && (
            <TextAreaField label="Motivo" placeholder="Queda en la bitácora de la empresa." value={reason} onChange={(event) => setReason(event.target.value)} error={reasonError} className="[&_textarea]:resize-none" />
          )}
          {(action === 'approve' || action === 'period') && <TextAreaField label="Nota" optional placeholder="Ej. Pagó por transferencia." className="[&_textarea]:resize-none" />}
        </form>
        <DialogFooter className="gap-y-2">
          <DialogClose asChild>
            <Button variant="outline">Cancelar</Button>
          </DialogClose>
          <Button type="submit" form="company-action-form" variant={danger ? 'destructive' : 'default'}>
            {confirm}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};
