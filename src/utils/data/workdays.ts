import type { TWeekDay, TWorkday } from '@/types/punch';

// Historial de marcas y semana de Héctor Arriaga (detalle del dueño y app del trabajador).

export const WORKDAYS: TWorkday[] = [
  {
    id: 'd11', date: '11 ene 2027', dayLabel: 'Lunes 11 de enero', worked: '5:42', breaks: '0:00', dayType: 'Diurna',
    punches: [{ id: 'p111', type: 'entry', time: '06:00' }],
  },
  {
    id: 'd09', date: '9 ene 2027', dayLabel: 'Sábado 9 de enero', worked: '8:01', breaks: '0:30', dayType: 'Diurna',
    punches: [
      { id: 'p091', type: 'entry', time: '06:00' },
      { id: 'p092', type: 'break-start', time: '10:00' },
      { id: 'p093', type: 'break-end', time: '10:30' },
      { id: 'p094', type: 'exit', time: '14:31' },
    ],
  },
  {
    id: 'd08', date: '8 ene 2027', dayLabel: 'Viernes 8 de enero', worked: '6:59', breaks: '0:30', dayType: 'Diurna',
    punches: [
      { id: 'p081', type: 'entry', time: '06:01' },
      { id: 'p082', type: 'break-start', time: '10:05' },
      { id: 'p083', type: 'break-end', time: '10:35' },
      { id: 'p084', type: 'exit', time: '13:30', previousTime: '14:00', flag: 'disagreement' },
    ],
  },
  {
    id: 'd07', date: '7 ene 2027', dayLabel: 'Jueves 7 de enero', worked: '9:40', breaks: '0:40', dayType: 'Diurna',
    punches: [
      { id: 'p071', type: 'entry', time: '06:00' },
      { id: 'p072', type: 'break-start', time: '11:00' },
      { id: 'p073', type: 'break-end', time: '11:40' },
      { id: 'p074', type: 'exit', time: '16:20' },
    ],
  },
  {
    id: 'd06', date: '6 ene 2027', dayLabel: 'Miércoles 6 de enero', worked: '7:28', breaks: '0:30', dayType: 'Diurna',
    punches: [
      { id: 'p061', type: 'entry', time: '06:00', previousTime: '06:12' },
      { id: 'p062', type: 'break-start', time: '10:00' },
      { id: 'p063', type: 'break-end', time: '10:30' },
      { id: 'p064', type: 'exit', time: '13:58' },
    ],
  },
  {
    id: 'd05', date: '5 ene 2027', dayLabel: 'Martes 5 de enero', worked: '9:02', breaks: '0:00', dayType: 'Diurna',
    punches: [
      { id: 'p051', type: 'entry', time: '05:58' },
      { id: 'p054', type: 'exit', time: '15:00', flag: 'to-review' },
    ],
  },
];

/** Semana del 4 al 10 de enero (la última terminada). */
export const LAST_WEEK: TWeekDay[] = [
  { day: 'Lunes', date: '4 ene', ordinary: '7:35', double: '0:00', triple: '0:00', breaks: '0:30', worked: '7:35', dayType: 'Diurna' },
  { day: 'Martes', date: '5 ene', ordinary: '8:00', double: '1:02', triple: '0:00', breaks: '0:00', worked: '9:02', dayType: 'Diurna', toReview: true },
  { day: 'Miércoles', date: '6 ene', ordinary: '7:28', double: '0:00', triple: '0:00', breaks: '0:30', worked: '7:28', dayType: 'Diurna' },
  { day: 'Jueves', date: '7 ene', ordinary: '8:00', double: '1:40', triple: '0:00', breaks: '0:40', worked: '9:40', dayType: 'Diurna' },
  { day: 'Viernes', date: '8 ene', ordinary: '6:59', double: '0:00', triple: '0:00', breaks: '0:30', worked: '6:59', dayType: 'Diurna' },
  { day: 'Sábado', date: '9 ene', ordinary: '7:58', double: '0:03', triple: '0:00', breaks: '0:30', worked: '8:01', dayType: 'Diurna' },
  { day: 'Domingo', date: '10 ene', ordinary: '0:00', double: '0:00', triple: '0:00', breaks: '0:00', worked: '0:00', dayType: '—', isRestDay: true },
];

export const LAST_WEEK_TOTALS = { ordinary: '46:00', double: '2:45', triple: '0:00', breaks: '2:40', worked: '48:45' };

/** Semana en curso (para la app del trabajador). */
export const CURRENT_WEEK: TWeekDay[] = [
  { day: 'Lunes', date: '11 ene', ordinary: '5:42', double: '0:00', triple: '0:00', breaks: '0:00', worked: '5:42', dayType: 'Diurna' },
  { day: 'Martes', date: '12 ene', ordinary: '—', double: '—', triple: '—', breaks: '—', worked: '—', dayType: '—' },
  { day: 'Miércoles', date: '13 ene', ordinary: '—', double: '—', triple: '—', breaks: '—', worked: '—', dayType: '—' },
  { day: 'Jueves', date: '14 ene', ordinary: '—', double: '—', triple: '—', breaks: '—', worked: '—', dayType: '—' },
  { day: 'Viernes', date: '15 ene', ordinary: '—', double: '—', triple: '—', breaks: '—', worked: '—', dayType: '—' },
  { day: 'Sábado', date: '16 ene', ordinary: '—', double: '—', triple: '—', breaks: '—', worked: '—', dayType: '—' },
  { day: 'Domingo', date: '17 ene', ordinary: '—', double: '—', triple: '—', breaks: '—', worked: '—', dayType: '—', isRestDay: true },
];

export const CURRENT_WEEK_TOTALS = { ordinary: '5:42', double: '0:00', triple: '0:00', breaks: '0:00', worked: '5:42' };

/** Pago estimado de la semana del 4 al 10 de enero (salario diario $520.00). */
export const ESTIMATED_PAY = {
  dailyWage: '$520.00',
  rows: [
    { label: 'Ordinario (6 días)', amount: '$3,120.00' },
    { label: 'Día de descanso', amount: '$520.00' },
    { label: 'Extra dobles (2:45)', amount: '$357.50' },
    { label: 'Extra triples (0:00)', amount: '$0.00' },
    { label: 'Descanso trabajado', amount: '$0.00' },
    { label: 'Prima dominical', amount: '$0.00' },
  ],
  total: '$3,997.50',
};
