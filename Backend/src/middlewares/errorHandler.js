import { ZodError } from 'zod';
import { AppError, ERROR_CODES } from '../utils/errors.js';

export function errorHandler(err, req, res, _next) {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: {
        code: err.code,
        message: err.message,
        details: err.details
      }
    });
  }

  if (err instanceof ZodError) {
    const firstIssue = err.issues[0];
    return res.status(400).json({
      error: {
        code: ERROR_CODES.VALIDATION_ERROR,
        message: firstIssue?.message || 'Datos de entrada inválidos.',
        details: err.flatten().fieldErrors
      }
    });
  }

  // Errores de PostgreSQL
  if (err?.code === '23505') {
    return res.status(409).json({
      error: {
        code: 'DUPLICATE_RECORD',
        message: 'Ya existe un registro con ese identificador único.'
      }
    });
  }

  if (err?.code === '23503') {
    return res.status(422).json({
      error: {
        code: ERROR_CODES.TERRITORIO_INVALIDO,
        message: 'La combinación de programa/actividad o municipio/parroquia/comuna no es válida.'
      }
    });
  }

  if (err?.code === '23514' || err?.code === 'P0001') {
    return res.status(422).json({
      error: {
        code: ERROR_CODES.VALIDATION_ERROR,
        message: err.message || 'Los datos violan una regla de integridad institucional.'
      }
    });
  }

  console.error('[ErrorHandler]', err);
  return res.status(500).json({
    error: {
      code: 'INTERNAL_SERVER_ERROR',
      message: 'Ocurrió un error interno en el servidor.'
    }
  });
}
