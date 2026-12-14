// Clases compartidas por los campos de formulario del dashboard (TextField, SelectField, TextAreaField…).

export const FIELD_BOX =
  'group/field flex items-center gap-2.5 rounded-lg border border-border bg-paper px-2.5 transition-colors hover:border-lead/50 focus-within:border-ink focus-within:bg-card focus-within:ring-4 focus-within:ring-ink/8';

export const FIELD_SIZE = {
  md: 'h-11',
  lg: 'h-12',
} as const;

export const FIELD_INPUT =
  'h-full min-w-0 flex-1 bg-transparent text-sm text-ink outline-none placeholder:text-lead/60 disabled:cursor-not-allowed lg:text-[0.9375rem]';

export const FIELD_ICON = 'shrink-0 text-lead transition-colors group-focus-within/field:text-ink';

export const FIELD_DISABLED = 'bg-bone/60 hover:border-border';

export const FIELD_ERROR = 'border-alert focus-within:border-alert focus-within:ring-alert/10';

export const FIELD_HELP = 'mt-1 text-xs leading-snug text-lead lg:text-[0.8125rem]';

export const FIELD_ERROR_TEXT = 'mt-1 text-xs leading-snug font-semibold text-alert lg:text-[0.8125rem]';
