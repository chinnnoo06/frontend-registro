import { HiOutlineChatBubbleOvalLeft, HiOutlineCheck } from 'react-icons/hi2';
import { PLANS } from '@/utils/data/catalogs';
import { PLAN, SERVICE_PERIODS } from '@/utils/data/company';
import { cn } from '@/utils/cn';
import { Badge } from '../../ui/shadcn/badge';
import { Button } from '../../ui/shadcn/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../../ui/shadcn/table';

const FEATURES = ['Marcas desde el celular', 'Corte semanal y bitácora', 'Avisos de la Ley Federal del Trabajo'];

// Plan (BillingPanel de la referencia): planes, uso actual e historial de periodos.
export const BillingPanel = () => {
  const currentIndex = PLANS.findIndex((plan) => plan.name === PLAN.name);

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-3">
        {PLANS.map((plan, index) => {
          const active = plan.name === PLAN.name;
          return (
            <div key={plan.name} className={cn('flex flex-col rounded-lg border p-4', active && 'border-primary ring-1 ring-primary')}>
              <div className="flex items-center justify-between">
                <h4 className="font-semibold">{plan.name}</h4>
                {active && <Badge>Tu plan</Badge>}
              </div>
              <p className="cifra mt-2 text-2xl font-bold">
                {plan.price}
                <span className="text-sm font-normal text-muted-foreground">/mes</span>
              </p>
              <ul className="my-4 flex-1 space-y-1.5 text-sm">
                {[`Hasta ${plan.workers} trabajadores`, ...FEATURES].map((feature) => (
                  <li key={feature} className="flex items-start gap-2">
                    <HiOutlineCheck className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                    {feature}
                  </li>
                ))}
              </ul>
              <Button variant={active ? 'outline' : index > currentIndex ? 'default' : 'outline'} disabled={active} asChild={!active}>
                {active ? (
                  <span>Plan actual</span>
                ) : (
                  <a href="https://wa.me/" target="_blank" rel="noopener noreferrer">
                    <HiOutlineChatBubbleOvalLeft />
                    {index > currentIndex ? `Subir a ${plan.name}` : `Cambiar a ${plan.name}`}
                  </a>
                )}
              </Button>
            </div>
          );
        })}
      </div>

      <p className="text-sm text-muted-foreground">
        Tienes {PLAN.activeWorkers} de {PLAN.workerLimit} trabajadores activos. Tu servicio está pagado hasta el {PLAN.expiresAt}. Si vence, tienes {PLAN.graceDays} días de gracia para renovar. Pasado ese plazo solo podrás consultar y exportar. Los cambios de plan y las renovaciones se hacen por WhatsApp. Precios en pesos al mes, más IVA si requieres factura.
      </p>

      <div>
        <h4 className="mb-2 font-medium">Periodos de servicio</h4>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Periodo</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead className="hidden sm:table-cell">Movimiento</TableHead>
                <TableHead className="text-end">Monto</TableHead>
                <TableHead className="w-24">Estado</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {SERVICE_PERIODS.map((period) => (
                <TableRow key={period.id}>
                  <TableCell className="whitespace-nowrap">{period.start} – {period.end}</TableCell>
                  <TableCell>{period.plan}</TableCell>
                  <TableCell className="hidden sm:table-cell">{period.kind} · {period.months} {period.months === 1 ? 'mes' : 'meses'}</TableCell>
                  <TableCell className="cifra text-end">{period.amount}</TableCell>
                  <TableCell>
                    <Badge variant={period.status === 'Vigente' ? 'default' : 'secondary'}>{period.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
};
