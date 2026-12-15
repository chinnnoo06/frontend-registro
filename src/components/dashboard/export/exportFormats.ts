/** Formatos de exportación. PDF para imprimir o firmar; Excel y CSV para la nómina o el contador. */
export type TExportFormat = 'pdf' | 'xlsx' | 'csv';

export const EXPORT_FORMATS: Record<TExportFormat, { label: string; extension: string; hint: string }> = {
  pdf: { label: 'PDF', extension: 'pdf', hint: 'Para imprimir, firmar o guardar.' },
  xlsx: { label: 'Excel', extension: 'xlsx', hint: 'Para la nómina o el contador.' },
  csv: { label: 'CSV', extension: 'csv', hint: 'Para importarlo en otro sistema.' },
};

/** Nombre del archivo: «jornada-hector-arriaga-2027-01-04-al-2027-01-10.pdf». */
export const exportFileName = (parts: string[], format: TExportFormat) =>
  `${parts
    .join('-')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')}.${EXPORT_FORMATS[format].extension}`;
