type TProgressBarProps = {
  /** De 0 a 100. */
  value: number;
  tone?: 'ink' | 'alert' | 'active' | 'card';
  size?: 'sm' | 'md';
  label: string;
  className?: string;
};

const TONE = { ink: 'bg-primary', alert: 'bg-alert', active: 'bg-active', card: 'bg-white' } as const;
const TRACK = { ink: 'bg-primary/15', alert: 'bg-alert/15', active: 'bg-active/15', card: 'bg-white/15' } as const;
const SIZE = { sm: 'h-1.5', md: 'h-2' } as const;

export const ProgressBar = ({ value, tone = 'ink', size = 'sm', label, className = '' }: TProgressBarProps) => (
  <div
    role="progressbar"
    aria-label={label}
    aria-valuenow={Math.round(value)}
    aria-valuemin={0}
    aria-valuemax={100}
    className={`overflow-hidden rounded-full ${SIZE[size]} ${TRACK[tone]} ${className}`}
  >
    <div className={`h-full rounded-full ${TONE[tone]}`} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} />
  </div>
);
