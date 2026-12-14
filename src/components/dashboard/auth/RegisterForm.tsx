import { useState } from 'react';
import { HiOutlineArrowLeft, HiOutlineArrowRight } from 'react-icons/hi2';
import { usePendingSubmit } from '@/hooks/usePendingSubmit';
import { ActionButton } from '../ui/buttons/ActionButton';
import { BUTTON_ICON } from '../ui/buttons/styles';
import { RegisterCompanyStep } from './RegisterCompanyStep';
import { RegisterOwnerStep } from './RegisterOwnerStep';
import { RegisterReviewStep } from './RegisterReviewStep';
import { RegisterStepper } from './RegisterStepper';

const STEPS = ['Tu empresa', 'Tus datos', 'Revisa y envía'] as const;

type TRegisterFormProps = {
  onSubmit: () => void;
};

// Registro de empresa por invitación, en tres pasos. Solo diseño: el paso cambia con estado local.
export const RegisterForm = ({ onSubmit }: TRegisterFormProps) => {
  const [step, setStep] = useState(0);
  const isLast = step === STEPS.length - 1;

  const { pending, wrap } = usePendingSubmit(1200);

  return (
    <>
      <RegisterStepper steps={STEPS} current={step} />
      <form
        className="space-y-5"
        noValidate
        onSubmit={(event) => {
          event.preventDefault();
          wrap(onSubmit)(undefined);
        }}
      >
        {step === 0 && <RegisterCompanyStep />}
        {step === 1 && <RegisterOwnerStep />}
        {step === 2 && <RegisterReviewStep onEdit={setStep} />}

        <div className="flex gap-2.5 pt-2.5">
          {step > 0 && (
            <ActionButton variant="outline" size="lg" onClick={() => setStep((value) => value - 1)}>
              <HiOutlineArrowLeft className={BUTTON_ICON} aria-hidden /> Atrás
            </ActionButton>
          )}
          {isLast ? (
            <ActionButton type="submit" size="lg" className="flex-1" loading={pending} loadingText="Enviando…">Enviar a revisión</ActionButton>
          ) : (
            <ActionButton size="lg" className="flex-1" onClick={() => setStep((value) => value + 1)}>
              Continuar <HiOutlineArrowRight className={BUTTON_ICON} aria-hidden />
            </ActionButton>
          )}
        </div>
      </form>
    </>
  );
};
