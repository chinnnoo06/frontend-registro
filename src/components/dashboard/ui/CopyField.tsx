import { useState } from 'react';
import { HiOutlineCheck, HiOutlineDocumentDuplicate } from 'react-icons/hi2';
import { ActionButton } from './buttons/ActionButton';
import { BUTTON_ICON } from './buttons/styles';

type TCopyFieldProps = {
  value: string;
  label: string;
};

// Enlace para copiar (activación, invitación, restablecer acceso).
export const CopyField = ({ value, label }: TCopyFieldProps) => {
  const [copied, setCopied] = useState(false);

  return (
    <div className="flex flex-col gap-2.5 rounded-lg border border-border bg-paper p-2.5 sm:flex-row sm:items-center">
      <code className="min-w-0 flex-1 truncate px-1 text-sm text-ink lg:text-sm" aria-label={label}>{value}</code>
      <ActionButton
        variant="outline"
        size="sm"
        onClick={() => {
          void navigator.clipboard?.writeText(value);
          setCopied(true);
        }}
      >
        {copied ? <HiOutlineCheck className={BUTTON_ICON} aria-hidden /> : <HiOutlineDocumentDuplicate className={BUTTON_ICON} aria-hidden />}
        {copied ? 'Copiado' : 'Copiar enlace'}
      </ActionButton>
    </div>
  );
};
