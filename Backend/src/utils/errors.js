export class AppError extends Error {
  constructor(statusCode, code, message, details = null) {
    super(message);
    this.name = 'AppError';
    this.statusCode = statusCode;
    this.code = code;
    this.details = details;
  }
}

export const ERROR_CODES = Object.freeze({
  UNAUTHORIZED: 'UNAUTHORIZED',
  ACCESO_RESTRINGIDO_ADMIN: 'ACCESO_RESTRINGIDO_ADMIN',
  ACCESO_RESTRINGIDO_AUTOR: 'ACCESO_RESTRINGIDO_AUTOR',
  REPORTE_BLOQUEADO_AUDITADO: 'REPORTE_BLOQUEADO_AUDITADO',
  ATENCION_CIUDADANO_SIN_SOPORTE: 'ATENCION_CIUDADANO_SIN_SOPORTE',
  VERSION_CONFLICT: 'VERSION_CONFLICT',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  NOT_FOUND: 'NOT_FOUND',
  TERRITORIO_INVALIDO: 'TERRITORIO_INVALIDO',
  ACCOUNT_LOCKED: 'ACCOUNT_LOCKED'
});
