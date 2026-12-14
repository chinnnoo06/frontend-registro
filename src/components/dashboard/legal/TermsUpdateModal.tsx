import { Link } from 'react-router';
import { ActionButton } from '../ui/buttons/ActionButton';
import { Checkbox } from '../ui/form/Checkbox';
import { Modal } from '../ui/Modal';

type TTermsUpdateModalProps = {
  open: boolean;
  onAccept: () => void;
  /** El trabajador solo acepta el aviso de privacidad; el dueño, también los términos. */
  includeTerms?: boolean;
};

const LINK = 'font-semibold text-foreground underline underline-offset-2';

// Modal obligatorio cuando hay una versión nueva del aviso de privacidad o de los términos. No deja usar el panel hasta aceptar.
export const TermsUpdateModal = ({ open, onAccept, includeTerms = true }: TTermsUpdateModalProps) => (
  <Modal
    open={open}
    required
    title="Actualizamos nuestro aviso de privacidad"
    description="Para seguir usando Jormenda, revisa los cambios y acéptalos. Tus registros no cambian."
    footer={<ActionButton onClick={onAccept}>Aceptar y continuar</ActionButton>}
  >
    <div className="space-y-5">
      <div className="rounded-lg bg-paper p-5 text-sm leading-relaxed text-foreground/85">
        <p className="font-semibold text-foreground">Versión 1.1 · 1 de febrero de 2027</p>
        <ul className="mt-2.5 list-disc space-y-1 ps-5">
          <li>Aclaramos cuánto tiempo guardamos cada registro de jornada.</li>
          <li>Agregamos cómo pedir una copia de tus datos.</li>
        </ul>
      </div>
      <div className="space-y-2.5">
        <Checkbox>
          Leí y acepto el <Link to="/aviso-de-privacidad" className={LINK}>aviso de privacidad</Link>.
        </Checkbox>
        {includeTerms && (
          <Checkbox>
            Leí y acepto los <Link to="/terminos" className={LINK}>términos y condiciones</Link>.
          </Checkbox>
        )}
      </div>
    </div>
  </Modal>
);
