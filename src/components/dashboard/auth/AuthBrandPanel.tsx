import { Logo } from '../layout/Logo';

// Panel decorativo de las pantallas de acceso: degradado de Papel a Rojo Sello y la j grande recortada (manual de identidad).
// Sin textos de venta: eso vive en la landing.
export const AuthBrandPanel = () => (
  <aside aria-hidden className="sticky top-0 hidden h-dvh overflow-hidden bg-linear-155 from-paper via-red-stamp/35 to-red-stamp lg:block">
    <div className="absolute inset-0 bg-radial-[at_0%_0%] from-paper via-paper/40 to-transparent to-60%" />
    <svg viewBox="0 0 100 100" className="absolute -right-[12%] -bottom-[16%] h-[85%] opacity-25">
      <path d="M64 41 V59 A18 18 0 0 1 28 59" fill="none" className="stroke-card" strokeWidth="15" />
      <circle cx="64" cy="24.5" r="9" className="fill-card" />
    </svg>
    <div className="absolute bottom-10 left-10">
      <Logo version="negative" className="h-9 opacity-90" />
    </div>
  </aside>
);
