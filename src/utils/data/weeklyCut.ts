// Corte semanal: horas de la última semana terminada y salario diario de cada trabajador.

export const WEEKLY_CUT = [
  { id: 't03', name: 'Luis Ortega Salas', initials: 'LO', ordinary: '46:00', double: '0:40', triple: '0:00', breaks: '3:20', wage: '520.00', estimate: '$4,246.70' },
  { id: 't10', name: 'Héctor Arriaga', initials: 'HA', ordinary: '46:00', double: '2:45', triple: '0:00', breaks: '2:40', wage: '520.00', estimate: '$3,997.50' },
  { id: 't01', name: 'José Luis Ramírez', initials: 'JR', ordinary: '42:40', double: '0:00', triple: '0:00', breaks: '3:30', wage: '520.00', estimate: '$3,640.00' },
  { id: 't07', name: 'Carlos Villanueva', initials: 'CV', ordinary: '39:30', double: '0:00', triple: '0:00', breaks: '3:15', wage: '450.00', estimate: '$3,150.00' },
  { id: 't12', name: 'Javier Quintero', initials: 'JQ', ordinary: '38:45', double: '0:00', triple: '0:00', breaks: '3:30', wage: '450.00', estimate: '$3,150.00' },
  { id: 't02', name: 'Martha Gómez Ruiz', initials: 'MG', ordinary: '37:10', double: '0:00', triple: '0:00', breaks: '4:00', wage: '410.00', estimate: '$2,870.00' },
  { id: 't09', name: 'Patricia Solís', initials: 'PS', ordinary: '36:50', double: '0:00', triple: '0:00', breaks: '3:45', wage: '480.00', estimate: '$3,360.00' },
  { id: 't11', name: 'Rosa María León', initials: 'RL', ordinary: '36:20', double: '0:00', triple: '0:00', breaks: '3:30', wage: '430.00', estimate: '$3,010.00' },
  { id: 't05', name: 'Ana Sofía Treviño', initials: 'AT', ordinary: '32:00', double: '0:00', triple: '0:00', breaks: '5:00', wage: '390.00', estimate: '$2,730.00' },
  { id: 't08', name: 'Diego Castañeda', initials: 'DC', ordinary: '30:00', double: '0:00', triple: '0:00', breaks: '3:00', wage: '330.00', estimate: '$2,310.00' },
  { id: 't14', name: 'Gabriela Duarte', initials: 'GD', ordinary: '40:00', double: '0:00', triple: '0:00', breaks: '3:30', wage: '400.00', estimate: '$2,800.00' },
  { id: 't04', name: 'Ricardo Méndez', initials: 'RM', ordinary: '37:30', double: '0:00', triple: '0:00', breaks: '2:30', wage: '', estimate: '' },
  { id: 't06', name: 'Fernando Ibarra', initials: 'FI', ordinary: '35:00', double: '0:00', triple: '0:00', breaks: '3:00', wage: '', estimate: '' },
  { id: 't13', name: 'Miguel Ángel Rocha', initials: 'MR', ordinary: '7:00', double: '0:00', triple: '0:00', breaks: '0:30', wage: '', estimate: '' },
];

/** Horas de toda la plantilla por día de la semana en curso (gráfica del inicio). */
export const TEAM_WEEK_CHART = [
  { day: 'Lun', ordinary: 92, overtime: 6 },
  { day: 'Mar', ordinary: 96, overtime: 4 },
  { day: 'Mié', ordinary: 94, overtime: 7 },
  { day: 'Jue', ordinary: 98, overtime: 3 },
  { day: 'Vie', ordinary: 90, overtime: 5 },
  { day: 'Sáb', ordinary: 41, overtime: 1 },
  { day: 'Dom', ordinary: 0, overtime: 0 },
];

/** Horas extra de toda la plantilla en las últimas 8 semanas; la última es la del corte (4 al 10 ene). */
export const OVERTIME_TREND = [
  { week: '16 nov', label: '16 al 22 nov', double: 4.5, triple: 0 },
  { week: '23 nov', label: '23 al 29 nov', double: 6, triple: 0.5 },
  { week: '30 nov', label: '30 nov al 6 dic', double: 7.25, triple: 1 },
  { week: '7 dic', label: '7 al 13 dic', double: 5.5, triple: 0 },
  { week: '14 dic', label: '14 al 20 dic', double: 8, triple: 1.25 },
  { week: '21 dic', label: '21 al 27 dic', double: 3, triple: 0 },
  { week: '28 dic', label: '28 dic al 3 ene', double: 2.5, triple: 0 },
  { week: '4 ene', label: '4 al 10 ene', double: 3 + 25 / 60, triple: 0 },
];
