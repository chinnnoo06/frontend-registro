# HoraFirme — Frontend (React + Vite)

> Contexto del producto y reglas de diseño para trabajar en el frontend. El backend (Express) está en `../backend` y no se toca desde aquí.
>
> Este proyecto contiene **todo** el frontend: la landing pública y los paneles (dueño, trabajador, admin), en una sola app. React Router separa la landing (`/` y páginas públicas) de los paneles (`/app/...`).

## Fase actual: solo diseño

En esta fase **solo se hace diseño**: maquetar la landing y el dashboard con componentes reutilizables.

- **No** se programa lógica: nada de `fetch`, servicios, estado global, esquemas de validación ni llamadas a la API. Eso lo conecta después otra persona.
- Las pantallas usan **datos de ejemplo** escritos a mano (constantes en `src/utils/data/`), con forma realista (nombres, horas, fechas en español de México).
- Los formularios se maquetan (inputs, errores de ejemplo, estados deshabilitados), sin lógica de envío.
- Se pueden usar diseños de dashboards existentes como referencia de **estructura**, pero el resultado siempre sigue las reglas y los colores de este archivo.

## Qué es HoraFirme

SaaS (aplicación web, PWA) para **registrar electrónicamente la jornada laboral** en México: entrada, inicio y fin de descanso, y salida. Calcula horas ordinarias y extra (dobles y triples) y muestra **avisos preventivos** cuando un trabajador se acerca a los límites legales.

- Desde el 1 de enero de 2027 la ley obliga a los patrones a llevar este registro electrónico. El primer cliente real es una empresa de transporte (choferes de carga).
- **Preventivo, no restrictivo:** la app calcula, avisa y documenta; nunca bloquea al trabajador por límites legales. Texto fijo que aparece en la interfaz junto a los avisos: "Estos avisos son informativos. El cumplimiento de la normativa de cada giro es responsabilidad del patrón."
- Toda la interfaz en **español de México**. Las horas se muestran en la zona horaria de la empresa.
- No hay registro público ni pagos en línea: la venta y el cobro son por WhatsApp; el dueño se registra con un enlace de invitación.

### Tres tipos de usuario (tres paneles distintos)

1. **Dueño (cliente):** panel de escritorio (también usable en celular). Administra su empresa y a sus trabajadores.
2. **Trabajador:** app **pensada primero para celular** (se instala como PWA). Muchos son choferes: botones grandes, una acción principal visible y lenguaje sencillo. **Nunca ve salarios ni montos de dinero**, solo horas.
3. **Administrador:** panel mínimo interno (invitaciones, aprobar empresas, pagos registrados).

### Pantallas

**Landing (pública):** como vive en la SPA, cuida el SEO básico: un solo `h1` por página, textos reales (no en imágenes), `alt` descriptivos. Secciones: hero, cómo funciona, beneficios y contexto legal (registro obligatorio desde 2027), giros (Transporte, General, Restaurantes/comercio, Trabajo del hogar), planes (precio por trabajador al mes, cotización por WhatsApp), preguntas frecuentes, contacto por WhatsApp. Footer con aviso de privacidad y términos.

**Acceso (sin sesión):**
- Login con pestañas "Soy dueño" / "Soy trabajador" (el dueño entra con correo; el trabajador con un usuario que le asigna su patrón). El login del administrador es una ruta aparte, sin enlace visible.
- Registro de empresa por invitación: un solo formulario con los datos de la empresa (tipo de persona, razón social, nombre comercial opcional, RFC, giro, domicilio, estado, zona horaria, logo opcional) y del dueño (nombre, correo, teléfono, foto opcional, contraseña), más la aceptación del aviso de privacidad y los términos.
- Verificar correo, recuperar contraseña, activar la cuenta del trabajador (define su contraseña y acepta el aviso de privacidad), confirmar cambio de correo. Cada enlace puede estar vencido o ya usado: diseñar ese estado de error.

**Estados de la empresa (pantallas completas o avisos):** en revisión (pendiente), rechazada (muestra el motivo y permite corregir y reenviar), suspendida, servicio por vencer o en gracia (aviso), servicio vencido (solo puede consultar; aviso fijo). También un **modal obligatorio** para aceptar una versión nueva del aviso de privacidad o de los términos, que no deja usar el panel hasta aceptar.

**Dueño:**
- Inicio: quién está trabajando, en descanso o fuera de turno ahora mismo, horas de hoy, alertas.
- Trabajadores: lista (activos y dados de baja), alta (con foto opcional), detalle, editar, dar de baja / reactivar, "Restablecer acceso" (genera un enlace para mandar por WhatsApp).
- Horas: por trabajador y por día o semana (ordinarias, extra dobles, extra triples, descansos); resumen semanal de toda la plantilla.
- Corte semanal: captura del salario diario de cada trabajador para la semana y pago estimado (con su leyenda de "estimado bruto e informativo").
- Correcciones: bandeja de solicitudes (aprobar o rechazar), corregir un registro con motivo, bitácora de cambios.
- Notificaciones, Mi empresa, Mi plan (plan, estado del servicio, vencimiento, trabajadores activos contra el límite), Mi perfil (datos, foto, contraseña, correo).

**Trabajador (celular primero):**
- Inicio: su estado (trabajando, en descanso, fuera de turno), un **botón grande** con la siguiente acción válida (entrada → iniciar descanso / salida → terminar descanso…), horas de hoy y cuánto le falta para el límite.
- Resumen semanal (solo horas), historial de jornadas, solicitar una corrección, ver sus solicitudes, aceptar o impugnar un cambio del patrón, notificaciones, su perfil (solo lectura).

**Administrador:** invitaciones (crear, ver estado, revocar), empresas (lista por estado, detalle, aprobar registrando el primer pago, rechazar con motivo, suspender), periodos de servicio.

## Stack

- React 19 + Vite + TypeScript, pnpm.
- Tailwind CSS v4 (configurado en `src/index.css` con `@theme`; no hay `tailwind.config`).
- React Router (`react-router`): para enlaces usar `Link` de `react-router`, **nunca** `next/link` ni nada de Next.js (no usar `'use client'`).
- Iconos: `react-icons`.
- Animaciones: `framer-motion` (solo landing).
- Alias `@/` = `src/`.

## Estructura de carpetas

```
src/
├── assets/
│   ├── fonts/            fuentes locales (.woff2), dadas de alta en index.css
│   └── media/            imágenes
├── components/
│   ├── landing/          componentes de la landing
│   │   ├── ui/           piezas base de la landing: buttons/, SectionTitle, SectionLabel, Reveal…
│   │   ├── layout/       header, footer…
│   │   └── <sección>/    p. ej. home/ (hero, cómo funciona…), pricing/
│   └── dashboard/        componentes de los paneles (dueño, trabajador, admin)
│       ├── ui/           piezas base del dashboard: buttons/, SectionTitle, SectionLabel, modales, inputs, badges…
│       ├── layout/       header, sidebar, navegación inferior del trabajador…
│       ├── <ruta>/       p. ej. home/, workers/, corrections/…
│       └── <entidad>/    componentes de una entidad que se usan en varias rutas
├── layouts/              layouts de ruta (envuelven las páginas: LandingLayout, DashboardLayout…)
├── pages/                una página por ruta, agrupadas igual que components/
├── routes/               definición de rutas
├── utils/
│   ├── data/             datos de ejemplo para el diseño
│   └── motion/           variantes de animación (landing)
└── hooks/, services/, stores/, schemas/, types/   ← se usan en la fase de lógica, no ahora
```

### Reglas de agrupación

- **Landing y dashboard están separados por completo**, cada uno con su propio `ui/`, aunque un componente se vea igual en los dos (p. ej. hay botones de landing y botones de dashboard). Más adelante se decide si se unen.
- **Por ruta:** los componentes de una pantalla van en la carpeta de su ruta. La pantalla de inicio del dashboard es `pages/dashboard/home/` y sus componentes van en `components/dashboard/home/`.
- **Por entidad**, cuando una entidad tiene componentes que se usan en varias rutas: van en su propia carpeta (p. ej. `components/dashboard/workers/WorkerCard.tsx`, usado en la lista de trabajadores y en el inicio). Mismo criterio que una carpeta `products/` usada por el catálogo y otras páginas.
- **`ui/`** = piezas genéricas de diseño, sin conocimiento de la app (botones, títulos, modales, inputs, badges, tarjetas base).
- **`layout/`** dentro de components = piezas de estructura (header, footer, sidebar). `src/layouts/` = el layout de la ruta que las acomoda.
- Los paneles del dueño, del trabajador y del admin pueden tener subcarpetas propias dentro de `dashboard/` si crecen (p. ej. `dashboard/worker-app/`).

## Reglas de diseño

### Colores

**Solo** los tokens definidos en `src/index.css` (`@theme`). Nada de colores sueltos (`#hex`, `bg-blue-500`, `text-gray-600`). Si falta un color, se agrega en `index.css` primero.

| Token | Uso |
|---|---|
| `red-stamp` | color principal (acciones primarias, acentos) |
| `dark-red-stamp` | hover y presionado del principal |
| `ink` | texto principal y apoyo |
| `lead` | texto secundario |
| `paper` | fondo (blanco cálido) |
| `bone` | superficies (cards, secciones alternas) |
| `border` | bordes y separadores |
| `active` | estado activo / correcto (p. ej. "trabajando") |
| `alert` | estado de alerta (avisos, "a revisar") |

Se usan como clases de Tailwind: `bg-red-stamp`, `text-ink`, `border-border`, `bg-bone`, `text-active`…; con opacidad: `bg-ink/90`.

### Tipografía

- Fuente: **DM Sans** (variable, local en `src/assets/fonts/`, declarada con `@font-face` en `index.css`). Es la fuente por defecto (`font-sans`). Si se agrega otra fuente, se descarga el `.woff2`, se pone en `assets/fonts/` y se declara en `index.css`; **no** se carga desde Google Fonts.
- **Todo texto tiene exactamente dos tamaños: uno para < lg y otro para lg en adelante**, aunque sean iguales. Ej.: `text-sm lg:text-base`, `text-base lg:text-base`.
- **Solo los títulos** pueden tener más tamaños por breakpoint (`sm:`, `md:`, `lg:`, `xl:`…). Ver `SectionTitle`.

### Espaciados

- **Base 5** en todos los espaciados (margin, padding, gap, space-x/y): `2.5`, `5`, `10`, `15`, `20`, `25`, `30`… Para espacios muy pequeños se permite `1`.
- En general **no cambian por breakpoint**. Excepción: contenedores grandes como cards, que pueden reducirse en pantallas chicas (p. ej. `p-5 lg:p-10`).

### Iconos

- De `react-icons`. **Primero Heroicons v2** (`react-icons/hi2`); si el icono no existe ahí, se busca en otra librería de `react-icons`.
- El tamaño siempre con `size-*` y con tamaño por breakpoint: `size-4 lg:size-4.5`, `size-5 lg:size-6`.

### Títulos y etiquetas

- **Todo título usa `SectionTitle`** (uno en `landing/ui/` y otro en `dashboard/ui/`): `h1` y `h2` comparten el mismo estilo base y solo cambian de tamaño. No se escriben `<h1>`/`<h2>` sueltos con clases propias.
- Las etiquetas o subtítulos cortos (sobre un título, encabezado de grupo) usan `SectionLabel`.
- Hoy son una **plantilla base**: su diseño final se define dentro del componente, en un solo lugar, y todas las páginas lo heredan.

### Botones

- Cada `ui/buttons/` tiene `styles.ts` (clases compartidas: base, variantes, ancho, icono) y `types.ts` (solo los tipos **compartidos** por todos los botones: variante, ancho…), y los componentes que los usan: `ActionButton` (acción / submit) y `LinkButton` (navegación con `Link` de React Router).
- El tipo de props de cada botón (`TActionButtonProps`, `TLinkButtonProps`) va **dentro de su propio archivo**, no en `types.ts`, porque solo se usa ahí. Regla general: un tipo va en un archivo de tipos solo si lo usan varios archivos.
- `ActionButton` acepta `loading` y `loadingText` (se deshabilita mientras carga). `LinkButton` recibe `href`: si es una URL externa (`http…`) abre en otra pestaña; si es una ruta interna, navega con React Router.
- En la landing los botones llevan una flecha fija; en el dashboard no, y el icono (si lo lleva) se pasa en `children` con `BUTTON_ICON`.
- Un botón nuevo (p. ej. `IconButton`) importa los estilos de `styles.ts`; no repite clases. Una variante nueva se agrega en `styles.ts` y en `types.ts`.

### Animaciones (solo landing)

- **La landing** anima la entrada de los elementos a la vista con el componente `Reveal` (`components/landing/ui/Reveal.tsx`) y las variantes de `src/utils/motion/` (p. ej. `<Reveal variants={fadeUp}>`). `RevealOnLoad` anima al montar.
- Las animaciones nuevas se agregan como variantes en `utils/motion/` con la misma forma (`hidden` / `show`) y se usan a través de `Reveal`. Las animaciones más complejas pueden tener su propio componente, siguiendo la misma organización.
- **El dashboard no tiene animaciones de entrada**: debe sentirse profesional y rápido. Solo transiciones sutiles de estado (hover, focus, abrir y cerrar un modal o menú).

## Convenciones de código

- Código (nombres de componentes, props, variables, archivos) en **inglés**; todo texto visible en **español de México**.
- Componentes con export nombrado (`export const WorkerCard = …`), un componente por archivo, nombre del archivo = nombre del componente.
- Tipos con prefijo `T` (`TButtonVariant`, `TWorkerCardProps`).
- Variantes con objetos de clases (`const SIZE = { … } as const`) en lugar de condicionales largos en el `className`.
- Accesibilidad básica: `alt` en imágenes, `aria-label` en botones que solo tienen icono, foco visible.
