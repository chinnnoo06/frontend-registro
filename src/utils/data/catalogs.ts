// Catálogos de las listas desplegables y opciones de los formularios.

export const MEXICAN_STATES = [
  'Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche', 'Chiapas', 'Chihuahua',
  'Ciudad de México', 'Coahuila', 'Colima', 'Durango', 'Estado de México', 'Guanajuato', 'Guerrero',
  'Hidalgo', 'Jalisco', 'Michoacán', 'Morelos', 'Nayarit', 'Nuevo León', 'Oaxaca', 'Puebla', 'Querétaro',
  'Quintana Roo', 'San Luis Potosí', 'Sinaloa', 'Sonora', 'Tabasco', 'Tamaulipas', 'Tlaxcala', 'Veracruz',
  'Yucatán', 'Zacatecas',
];

export const TIME_ZONES = [
  'Centro (Ciudad de México)',
  'Pacífico (Mazatlán)',
  'Noroeste (Tijuana)',
  'Sureste (Cancún)',
];

export const INDUSTRIES = ['Transporte', 'General', 'Restaurantes y comercio', 'Trabajo del hogar'];

export const WEEK_DAYS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];

export const CORRECTION_REASONS = [
  'Olvidé marcar',
  'Sin señal o sin conexión',
  'Marqué por error',
  'Hora equivocada',
  'Cierre automático',
  'Otro',
] as const;

export const PUNCH_TYPES = ['Entrada', 'Inicio de descanso', 'Fin de descanso', 'Salida'];

export const PLANS = [
  { name: 'Inicial', workers: 10, price: '$450' },
  { name: 'Pyme', workers: 20, price: '$850' },
  { name: 'Empresa', workers: 100, price: '$3,500' },
] as const;

export const PASSWORD_HELP = 'De 8 a 72 caracteres.';
