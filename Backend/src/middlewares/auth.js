import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';
import { query } from '../db/pool.js';
import { AppError, ERROR_CODES } from '../utils/errors.js';
import { ROLES } from '../utils/constants.js';

export async function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : null;

    if (!token) {
      throw new AppError(401, ERROR_CODES.UNAUTHORIZED, 'Sesión no autenticada. Inicia sesión para continuar.');
    }

    let payload;
    try {
      payload = jwt.verify(token, env.JWT_ACCESS_SECRET);
    } catch {
      throw new AppError(401, ERROR_CODES.UNAUTHORIZED, 'Tu sesión ha expirado o el token es inválido.');
    }

    const { rows } = await query(
      `SELECT id, cedula, email, nombre, rol, cargo, departamento, avatar_url AS avatar, activo
       FROM usuarios
       WHERE id = $1`,
      [payload.sub]
    );

    if (rows.length === 0 || !rows[0].activo) {
      throw new AppError(401, ERROR_CODES.UNAUTHORIZED, 'Usuario inactivo o no encontrado.');
    }

    req.user = rows[0];
    next();
  } catch (err) {
    next(err);
  }
}

export function requireAdmin(req, res, next) {
  if (!req.user || req.user.rol !== ROLES.ADMIN) {
    return next(
      new AppError(
        403,
        ERROR_CODES.ACCESO_RESTRINGIDO_ADMIN,
        'Esta operación es exclusiva para el perfil Administrador.'
      )
    );
  }
  return next();
}
