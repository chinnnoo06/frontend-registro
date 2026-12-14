// Clases compartidas por los campos de formulario (TextField, SelectField, TextAreaField…).
// Mismo acabado que Input, Label y FormDescription de shadcn/ui; los errores van en ámbar (manual).

export const FIELD_BOX =
  'group/field flex w-full min-w-0 items-center gap-2 rounded-md border border-input bg-transparent px-3 shadow-xs transition-[color,box-shadow] focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/50 dark:bg-input/30';

export const FIELD_SIZE = {
  md: 'h-11 sm:h-9',
  lg: 'h-10',
} as const;

export const FIELD_INPUT =
  'h-full min-w-0 flex-1 bg-transparent text-base text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed md:text-sm';

export const FIELD_ICON = 'shrink-0 text-muted-foreground [&_svg]:size-4';

export const FIELD_DISABLED = 'cursor-not-allowed opacity-60';

export const FIELD_ERROR = 'border-alert focus-within:border-alert focus-within:ring-alert/20';

export const FIELD_HELP = 'mt-2 text-sm text-muted-foreground';

export const FIELD_ERROR_TEXT = 'mt-2 text-sm font-medium text-alert';
