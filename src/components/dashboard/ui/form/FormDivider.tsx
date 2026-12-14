type TFormDividerProps = {
  children?: string;
};

// Separador «o» entre la acción principal y la alterna.
export const FormDivider = ({ children = 'o' }: TFormDividerProps) => (
  <div className="relative my-4">
    <div className="absolute inset-0 flex items-center">
      <span className="w-full border-t" />
    </div>
    <div className="relative flex justify-center text-xs uppercase">
      <span className="bg-card px-2 text-muted-foreground">{children}</span>
    </div>
  </div>
);
