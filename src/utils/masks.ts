// Máscaras de captura: el valor se formatea mientras la persona escribe.

/** Teléfono mexicano de 10 dígitos: «477 318 9902». */
export const maskPhone = (value: string) => {
  const digits = value.replace(/\D/g, '').slice(0, 10);
  return [digits.slice(0, 3), digits.slice(3, 6), digits.slice(6)].filter(Boolean).join(' ');
};

export const PHONE_PATTERN = /^\d{3} \d{3} \d{4}$/;
export const PHONE_MESSAGE = 'Escribe los 10 dígitos del teléfono.';

/** RFC en mayúsculas, sin espacios ni guiones; 12 caracteres (moral) o 13 (física). */
export const maskRfc = (value: string, length: 12 | 13 = 13) =>
  value
    .toUpperCase()
    .replace(/[^A-ZÑ&0-9]/g, '')
    .slice(0, length);

/** Patrón del SAT: 3 letras (moral) o 4 (física), fecha AAMMDD y homoclave de 3. */
export const RFC_PATTERN = { 12: /^[A-ZÑ&]{3}\d{6}[A-Z0-9]{3}$/, 13: /^[A-ZÑ&]{4}\d{6}[A-Z0-9]{3}$/ } as const;

export const rfcLengthFor = (personType: string): 12 | 13 => (/moral/i.test(personType) ? 12 : 13);

export const rfcMessage = (length: 12 | 13) =>
  length === 12 ? 'El RFC de una persona moral tiene 12 caracteres: 3 letras, 6 números de fecha y 3 de homoclave.' : 'El RFC de una persona física tiene 13 caracteres: 4 letras, 6 números de fecha y 3 de homoclave.';
