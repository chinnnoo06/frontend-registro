type TSignatureLineProps = {
  label?: string;
  className?: string;
};

// El renglón de firma del manual: línea fina con una marca roja al inicio.
export const SignatureLine = ({ label, className = '' }: TSignatureLineProps) => (
  <div className={className}>
    {label && <p className="mb-5 text-sm text-muted-foreground">{label}</p>}
    <div className="flex h-px" aria-hidden>
      <span className="w-8 bg-red-stamp" />
      <span className="flex-1 bg-ink" />
    </div>
  </div>
);
