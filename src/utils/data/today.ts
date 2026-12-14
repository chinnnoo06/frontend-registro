// Fecha y reglas de la demo: primer lunes con el registro electrónico obligatorio.

export const TODAY = {
  iso: '2027-01-11',
  long: 'Lunes 11 de enero de 2027',
  short: 'Lun 11 ene',
  time: '11:42',
  week: '11 al 17 de enero de 2027',
  lastClosedWeek: '4 al 10 de enero de 2027',
};

/** Límites de 2027 (la jornada semanal baja cada año hasta 40 h en 2030). */
export const RULES_2027 = {
  weeklyLimit: '46:00',
  weeklyLimitHours: 46,
  weeklyOvertimeCap: '9:00',
  dailyLimit: '8:00',
};
