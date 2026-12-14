import type { TAuditEntry } from '@/types/auditLog';

type TAuditLogListProps = {
  entries: TAuditEntry[];
};

// Bitácora: quién cambió qué y cuándo. Solo se agregan entradas, nunca se editan.
export const AuditLogList = ({ entries }: TAuditLogListProps) => (
  <ol>
    {entries.map((entry) => (
      <li key={entry.id} className="grid gap-1 border-b border-border px-5 py-5 last:border-0 sm:grid-cols-[10rem_1fr] sm:gap-5">
        <p className="text-xs text-lead tabular-nums lg:text-sm">{entry.when}</p>
        <div className="min-w-0">
          <p className="text-sm text-ink lg:text-base">
            <span className="font-semibold">{entry.who}</span> · {entry.action}
          </p>
          <p className="mt-1 text-sm text-lead lg:text-sm">{entry.detail}</p>
          {(entry.before || entry.after) && (
            <p className="mt-2.5 inline-flex items-center gap-2.5 rounded-md bg-paper px-2.5 py-1 text-sm tabular-nums lg:text-sm">
              {entry.before && <span className="text-lead line-through decoration-lead/60">{entry.before}</span>}
              {entry.before && <span className="text-lead" aria-hidden>→</span>}
              <span className="font-semibold text-ink">{entry.after}</span>
            </p>
          )}
        </div>
      </li>
    ))}
  </ol>
);
