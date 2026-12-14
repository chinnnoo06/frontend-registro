// Horas decimales a «h:mm h» (7.58 → «7:35 h»), como se escriben las horas en Jormenda.
export const formatHours = (value: number) => {
  const hours = Math.floor(value);
  const minutes = Math.round((value - hours) * 60);
  return `${hours}:${String(minutes).padStart(2, '0')} h`;
};
