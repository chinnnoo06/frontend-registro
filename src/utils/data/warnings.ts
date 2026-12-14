import type { TWarning } from '@/types/warning';

// Avisos preventivos de la plantilla (textos corregidos según las reglas de 2027).

export const WARNINGS: TWarning[] = [
  { id: 'a1', workerName: 'Luis Ortega Salas', title: 'Rebasó la jornada semanal', detail: 'Lleva 46:40 esta semana; el máximo de 2027 es 46:00. Lo que pasa del tope cuenta como extra doble hasta 9 h en la semana; después, triple.', level: 'limit' },
  { id: 'a2', workerName: 'Héctor Arriaga', title: 'Se acerca al tope de horas extra', detail: 'Lleva 4:15 extra de 9:00 permitidas esta semana.', level: 'limit' },
  { id: 'a3', workerName: 'Diego Castañeda', title: 'Menor de edad (16 años)', detail: 'Límite normal de jornada, sin horas extra, sin trabajar en domingo y sin trabajar después de las 22:00.', level: 'condition' },
  { id: 'a4', workerName: 'Ana Sofía Treviño', title: 'Periodo de lactancia', detail: 'Sus pausas de lactancia no se marcan como descanso: cuentan como tiempo trabajado.', level: 'condition' },
  { id: 'a5', title: 'Transporte: pausas en ruta', detail: 'Recuerda que tus operadores registren sus descansos durante la ruta, no solo la entrada y la salida.', level: 'industry' },
];

/** Avisos que ve Héctor en su app. */
export const MY_WARNINGS: TWarning[] = [
  { id: 'w1', title: 'Te faltan 2:18 para tu límite de hoy', detail: 'A partir de ahí las horas cuentan como extra. Si te piden quedarte, queda registrado.', level: 'limit' },
  { id: 'w2', title: 'Llevas 4:15 extra esta semana', detail: 'El tope en 2027 es de 9:00 extra por semana.', level: 'limit' },
];

export const LEGAL_NOTICES = {
  general: [
    { title: 'Registro electrónico obligatorio', text: 'Desde el 1 de enero de 2027 tu empresa debe registrar la jornada de cada persona trabajadora de forma electrónica, con hora de inicio y fin.', source: 'Art. 132, fr. XXXIV, LFT · DOF, 1 de mayo de 2026' },
    { title: 'Jornada semanal de 46 horas en 2027', text: 'La jornada máxima baja a 46 horas en 2027 y llega a 40 en 2030. El tope de horas extra en 2027 es de 9 por semana.', source: 'Transitorios segundo y cuarto · DOF, 1 de mayo de 2026' },
    { title: 'Multa por no registrar', text: 'La multa va de $29,327.50 a $586,550.00 (250 a 5,000 UMA, UMA 2026). La UMA se actualiza cada febrero.', source: 'Art. 994, fr. IV Bis, LFT · INEGI' },
  ],
  industry: [
    { title: 'Descansos durante la ruta', text: 'Registra cada pausa de tus operadores. Una jornada sin descansos registrados se marca para revisión.', source: 'Perfil de giro: Transporte' },
    { title: 'Jornada nocturna de 7 horas', text: 'Los operadores en turno nocturno tienen una jornada ordinaria de 7 horas; lo que pase de ahí es extra.', source: 'Art. 61, LFT' },
  ],
};

export const WARNINGS_LEGEND =
  'Estos avisos son informativos. El cumplimiento de la normativa de cada giro es responsabilidad del patrón.';

export const ESTIMATE_LEGEND =
  'Estimado bruto e informativo. No incluye ISR, IMSS, deducciones, prestaciones (aguinaldo, vacaciones, prima vacacional, PTU), salario mínimo ni el pago adicional por días de descanso obligatorio (festivos). Si el trabajador laboró en alguno, calcúlalo aparte. El cálculo de la nómina es responsabilidad del patrón.';

export const LACTATION_HELP =
  'Si tienes pausas de lactancia, no las marques como descanso: cuentan como tiempo trabajado.';

export const LACTATION_OWNER_HELP =
  'Si tienes pausas de lactancia, no las marques como descanso: cuentan como tiempo trabajado. Indícaselo a la trabajadora.';
