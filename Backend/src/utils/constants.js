export const ROLES = Object.freeze({
  ADMIN: 'Admin',
  TRABAJADOR: 'Trabajador'
});

export const ESTADOS_REPORTE = Object.freeze({
  PENDIENTE: 'PENDIENTE',
  ENTREGADO: 'ENTREGADO'
});

export const MESES_ANIO = Object.freeze([
  { num: 1, key: 'enero', nombre: 'Enero', trimestre: 'T1', semestre: 'S1' },
  { num: 2, key: 'febrero', nombre: 'Febrero', trimestre: 'T1', semestre: 'S1' },
  { num: 3, key: 'marzo', nombre: 'Marzo', trimestre: 'T1', semestre: 'S1' },
  { num: 4, key: 'abril', nombre: 'Abril', trimestre: 'T2', semestre: 'S1' },
  { num: 5, key: 'mayo', nombre: 'Mayo', trimestre: 'T2', semestre: 'S1' },
  { num: 6, key: 'junio', nombre: 'Junio', trimestre: 'T2', semestre: 'S1' },
  { num: 7, key: 'julio', nombre: 'Julio', trimestre: 'T3', semestre: 'S2' },
  { num: 8, key: 'agosto', nombre: 'Agosto', trimestre: 'T3', semestre: 'S2' },
  { num: 9, key: 'septiembre', nombre: 'Septiembre', trimestre: 'T3', semestre: 'S2' },
  { num: 10, key: 'octubre', nombre: 'Octubre', trimestre: 'T4', semestre: 'S2' },
  { num: 11, key: 'noviembre', nombre: 'Noviembre', trimestre: 'T4', semestre: 'S2' },
  { num: 12, key: 'diciembre', nombre: 'Diciembre', trimestre: 'T4', semestre: 'S2' }
]);

export function getCaracasCurrentYearAndMonth() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Caracas',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).formatToParts(new Date());

  const year = Number(parts.find((p) => p.type === 'year')?.value || 2026);
  const month = Number(parts.find((p) => p.type === 'month')?.value || 1);
  return { year, month };
}

/**
 * Sanitiza celdas contra CSV Formula Injection en Excel (=, +, -, @, \t, \r)
 */
export function sanitizeCsvCell(cell) {
  if (cell === null || cell === undefined) return '""';
  let str = String(cell);
  if (/^[=+\-@\t\r]/.test(str)) {
    str = `'${str}`;
  }
  return `"${str.replace(/"/g, '""')}"`;
}

export function isUuid(str) {
  return typeof str === 'string' && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(str);
}
