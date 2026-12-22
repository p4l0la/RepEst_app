// Funciones puras de formateo para la interfaz de IREMUJER

/**
 * Formatea una fecha ISO o YYYY-MM-DD a formato visual DD/MM/YYYY
 * @param {string} dateStr 
 * @returns {string}
 */
export function formatDate(dateStr) {
  if (!dateStr) return '';
  const clean = String(dateStr).split('T')[0];
  const parts = clean.split('-');
  if (parts.length === 3) {
    const [year, month, day] = parts;
    return `${day.padStart(2, '0')}/${month.padStart(2, '0')}/${year}`;
  }
  return dateStr;
}

/**
 * Formatea un número con separadores de miles y decimales estándar
 * @param {number|string} value 
 * @param {number} decimals 
 * @returns {string}
 */
export function formatNumber(value, decimals = 0) {
  const num = Number(value);
  if (isNaN(num)) return '0';
  return num.toLocaleString('es-VE', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

/**
 * Formatea un valor a representación porcentual (ej: 85,4%)
 * @param {number|string} value 
 * @param {number} decimals 
 * @returns {string}
 */
export function formatPercentage(value, decimals = 1) {
  const num = Number(value);
  if (isNaN(num)) return '0%';
  return `${num.toLocaleString('es-VE', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  })}%`;
}

/**
 * Extrae iniciales legibles de una persona ignorando títulos académicos
 * @param {string} name 
 * @returns {string}
 */
export function formatInitials(name) {
  if (!name) return 'IM';
  const ignoredPrefixes = ['lcda.', 'lcdo.', 'dra.', 'dr.', 'abg.', 'psic.', 't.s.', 'ing.', 'prof.', 'abog.'];
  const words = name
    .trim()
    .split(/\s+/)
    .filter(word => !ignoredPrefixes.includes(word.toLowerCase()));

  if (words.length === 0) return 'IM';
  if (words.length === 1) return words[0].substring(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

/**
 * Limpia y normaliza texto para descripciones o códigos seguros en descargas
 * @param {string} text 
 * @returns {string}
 */
export function sanitizeFilename(text) {
  return (text || 'archivo')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9_-]/g, '_');
}
