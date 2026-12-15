// Reporte de jornada de un trabajador (pantalla Reportes). Semana del 4 al 10 de enero de 2027.
// En la fase de diseño todos los trabajadores muestran estos mismos días.

export type TReportPunch = {
  time: string;
  /** Hora antes de una corrección. */
  previous?: string;
};

export type TReportStatus = 'ok' | 'corrected' | 'disputed' | 'to-review' | 'rest';

export type TReportRow = {
  day: string;
  date: string;
  entry?: TReportPunch;
  breakStart?: TReportPunch;
  breakEnd?: TReportPunch;
  exit?: TReportPunch;
  worked: string;
  ordinary: string;
  double: string;
  triple: string;
  status: TReportStatus;
};

export const REPORT_ROWS: TReportRow[] = [
  { day: 'Lun', date: '4 ene', entry: { time: '06:00' }, breakStart: { time: '10:00' }, breakEnd: { time: '10:30' }, exit: { time: '14:05' }, worked: '7:35', ordinary: '7:35', double: '0:00', triple: '0:00', status: 'ok' },
  { day: 'Mar', date: '5 ene', entry: { time: '05:58' }, exit: { time: '15:00' }, worked: '9:02', ordinary: '8:00', double: '1:02', triple: '0:00', status: 'to-review' },
  { day: 'Mié', date: '6 ene', entry: { time: '06:00', previous: '06:12' }, breakStart: { time: '10:00' }, breakEnd: { time: '10:30' }, exit: { time: '13:58' }, worked: '7:28', ordinary: '7:28', double: '0:00', triple: '0:00', status: 'corrected' },
  { day: 'Jue', date: '7 ene', entry: { time: '06:00' }, breakStart: { time: '11:00' }, breakEnd: { time: '11:40' }, exit: { time: '16:20' }, worked: '9:40', ordinary: '8:00', double: '1:40', triple: '0:00', status: 'ok' },
  { day: 'Vie', date: '8 ene', entry: { time: '06:01' }, breakStart: { time: '10:05' }, breakEnd: { time: '10:35' }, exit: { time: '13:30', previous: '14:00' }, worked: '6:59', ordinary: '6:59', double: '0:00', triple: '0:00', status: 'disputed' },
  { day: 'Sáb', date: '9 ene', entry: { time: '06:00' }, breakStart: { time: '10:00' }, breakEnd: { time: '10:30' }, exit: { time: '14:31' }, worked: '8:01', ordinary: '7:58', double: '0:03', triple: '0:00', status: 'ok' },
  { day: 'Dom', date: '10 ene', worked: '0:00', ordinary: '0:00', double: '0:00', triple: '0:00', status: 'rest' },
];

export const REPORT_TOTALS = { worked: '48:45', ordinary: '46:00', double: '2:45', triple: '0:00', breaks: '2:40' };

/** Correcciones e impugnaciones del periodo, tal como quedaron registradas. */
export const REPORT_EVENTS = [
  { date: 'Mar 5 ene', kind: 'Por revisar', tone: 'alert', text: 'Salida cerrada sola a las 15:00. El trabajador pidió cambiarla a 14:05; la solicitud sigue pendiente.' },
  { date: 'Mié 6 ene', kind: 'Corrección aprobada', tone: 'active', text: 'Entrada de 06:12 a 06:00, a petición del trabajador (sin señal en el patio). La aprobó el dueño el 6 ene.' },
  { date: 'Vie 8 ene', kind: 'Impugnada', tone: 'primary', text: 'El dueño cambió la salida de 14:00 a 13:30 («la unidad se entregó a las 13:30»). El trabajador la impugnó: «Me quedé a descargar hasta las 14:00».' },
] as const;
