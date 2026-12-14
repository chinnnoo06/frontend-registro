import { Link } from 'react-router';
import { Checkbox } from '../ui/form/Checkbox';
import { SectionLabel } from '../ui/SectionLabel';

type TRegisterReviewStepProps = {
  onEdit: (step: number) => void;
};

const SUMMARY = [
  { step: 0, label: 'Empresa', value: 'Transportes Hernández del Bajío, S.A. de C.V.', detail: 'Persona moral · RFC THB150312KQ8 · Transporte' },
  { step: 0, label: 'Domicilio', value: 'Av. Insurgentes 1450, Col. Industrial, 37490 León', detail: 'Guanajuato · Centro (Ciudad de México) · La semana empieza en lunes' },
  { step: 1, label: 'Dueño', value: 'Laura Hernández', detail: 'laura@transportesdelbajio.mx · 477 118 2045' },
];

const LINK = 'font-semibold text-ink underline underline-offset-2';

// Paso 3 del registro: resumen y aceptación del aviso de privacidad y los términos.
export const RegisterReviewStep = ({ onEdit }: TRegisterReviewStepProps) => (
  <>
    <div className="divide-y divide-border rounded-xl border border-border bg-card">
      {SUMMARY.map(({ step, label, value, detail }) => (
        <div key={label} className="flex items-start justify-between gap-5 p-5">
          <div className="min-w-0">
            <SectionLabel>{label}</SectionLabel>
            <p className="mt-1 text-sm font-semibold text-ink lg:text-base">{value}</p>
            <p className="text-xs text-lead tabular-nums lg:text-sm">{detail}</p>
          </div>
          <button type="button" onClick={() => onEdit(step)} className="cursor-pointer text-sm font-semibold text-red-stamp hover:underline lg:text-sm">
            Editar
          </button>
        </div>
      ))}
    </div>
    <div className="space-y-2.5 rounded-xl bg-paper p-5">
      <Checkbox>
        Acepto el <Link to="/aviso-de-privacidad" className={LINK}>aviso de privacidad</Link>.
      </Checkbox>
      <Checkbox>
        Acepto los <Link to="/terminos" className={LINK}>términos y condiciones</Link>.
      </Checkbox>
    </div>
  </>
);
