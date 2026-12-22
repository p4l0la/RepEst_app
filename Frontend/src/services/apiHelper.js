/**
 * Utilidad para simular latencia de red asíncrona en el cliente
 * @param {number} ms 
 * @returns {Promise<void>}
 */
export const delay = (ms = 150) => new Promise(resolve => setTimeout(resolve, ms));
