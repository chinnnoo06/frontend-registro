type TFormDividerProps = {
  children?: string;
};

// Separador «o» entre la acción principal y la alterna.
export const FormDivider = ({ children = 'o' }: TFormDividerProps) => (
  <div className="my-5 flex items-center gap-5 text-sm text-lead lg:text-sm">
    <span className="h-px flex-1 bg-border" />
    {children}
    <span className="h-px flex-1 bg-border" />
  </div>
);
