import { useState } from 'react';
import { toast } from 'sonner';
import { useTheme } from '@/hooks/useTheme';
import type { TTheme } from '@/types/theme';
import { usePendingSubmit } from '@/hooks/usePendingSubmit';
import { SubmitButton } from '../../ui/buttons/SubmitButton';
import { Label } from '../../ui/shadcn/label';
import { RadioGroup, RadioGroupItem } from '../../ui/shadcn/radio-group';

// Miniaturas del tema, como en la referencia, con los colores del manual (Hueso / Tinta).
const PREVIEW = {
  light: { frame: 'bg-[#f1ece6]', card: 'bg-white', line: 'bg-[#f1ece6]' },
  dark: { frame: 'bg-[#171213]', card: 'bg-[#2a2324]', line: 'bg-[#6a6360]' },
};

const ThemePreview = ({ tone }: { tone: 'light' | 'dark' }) => {
  const colors = PREVIEW[tone];
  return (
    <div className={`space-y-2 rounded-sm p-2 ${colors.frame}`}>
      <div className={`space-y-2 rounded-md p-2 shadow-xs ${colors.card}`}>
        <div className={`h-2 w-20 rounded-lg ${colors.line}`} />
        <div className={`h-2 w-25 max-w-full rounded-lg ${colors.line}`} />
      </div>
      {[0, 1].map((row) => (
        <div key={row} className={`flex items-center space-x-2 rounded-md p-2 shadow-xs ${colors.card}`}>
          <div className={`h-4 w-4 shrink-0 rounded-full ${colors.line}`} />
          <div className={`h-2 w-25 max-w-full rounded-lg ${colors.line}`} />
        </div>
      ))}
    </div>
  );
};

const OPTIONS: { value: TTheme; label: string }[] = [
  { value: 'light', label: 'Claro' },
  { value: 'dark', label: 'Oscuro' },
  { value: 'system', label: 'Sistema' },
];

// Apariencia (AppearanceForm de la referencia): claro, oscuro o el del sistema.
export const AppearanceForm = () => {
  const { theme, setTheme } = useTheme();
  const [value, setValue] = useState<TTheme>(theme);
  const { pending, wrap } = usePendingSubmit(500);

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        wrap(() => {
          setTheme(value);
          toast.success('Actualizamos tu apariencia');
        })(undefined);
      }}
      className="space-y-8"
    >
      <div className="grid gap-2">
        <Label>Tema</Label>
        <p className="text-sm text-muted-foreground">Elige cómo se ve el panel. «Sistema» sigue la configuración de tu equipo.</p>
        <RadioGroup value={value} onValueChange={(next) => setValue(next as TTheme)} className="grid max-w-xl grid-cols-2 gap-8 pt-2 sm:grid-cols-3">
          {OPTIONS.map((option) => (
            <Label key={option.value} className="block cursor-pointer [&:has([data-state=checked])>div]:border-primary">
              <RadioGroupItem value={option.value} className="sr-only" />
              <div className="items-center rounded-md border-2 border-muted p-1 hover:border-accent">
                {option.value === 'system' ? (
                  <div className="grid grid-cols-2 overflow-hidden rounded-sm">
                    <ThemePreview tone="light" />
                    <ThemePreview tone="dark" />
                  </div>
                ) : (
                  <ThemePreview tone={option.value} />
                )}
              </div>
              <span className="block w-full p-2 text-center font-normal">{option.label}</span>
            </Label>
          ))}
        </RadioGroup>
      </div>
      <SubmitButton pending={pending}>Actualizar preferencias</SubmitButton>
    </form>
  );
};
