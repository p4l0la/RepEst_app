import express from 'express';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { query, withTransaction } from '../db/pool.js';
import { requireAuth, requireAdmin } from '../middlewares/auth.js';
import { registrarAuditoria } from '../services/auditoriaService.js';
import { AppError, ERROR_CODES } from '../utils/errors.js';

const router = express.Router();

const miPerfilSchema = z.object({
  nombre: z.string().trim().min(3, 'El nombre debe tener al menos 3 caracteres.').optional(),
  email: z.string().trim().email('Correo electrónico inválido.').optional(),
  cedula: z.string().trim().min(5, 'Cédula inválida.').optional(),
  passwordActual: z.string().optional(),
  passwordNueva: z.string().min(6, 'La nueva contraseña debe tener al menos 6 caracteres.').optional()
});

const adminUpdateUsuarioSchema = z.object({
  nombre: z.string().trim().min(3).optional(),
  email: z.string().trim().email().optional(),
  cedula: z.string().trim().min(5).optional(),
  cargo: z.string().trim().max(150).nullable().optional(),
  departamento: z.string().trim().max(150).nullable().optional(),
  rol: z.enum(['Admin', 'Trabajador']).optional(),
  activo: z.boolean().optional(),
  passwordNueva: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres.').optional()
});

const aprobarSchema = z.object({
  rol: z.enum(['Admin', 'Trabajador']).default('Trabajador')
});

function serializeUsuario(row) {
  return {
    id: row.id,
    cedula: row.cedula,
    email: row.email,
    nombre: row.nombre,
    rol: row.rol,
    cargo: row.cargo || '',
    departamento: row.departamento || '',
    avatar: row.avatar_url || null,
    activo: row.activo,
    estadoAprobacion: row.estado_aprobacion,
    ultimoAcceso: row.ultimo_acceso,
    creadoEn: row.created_at
  };
}

// Listar todos los usuarios y solicitudes pendientes (Admin)
router.get('/', requireAuth, requireAdmin, async (_req, res, next) => {
  try {
    const { rows } = await query(
      `SELECT id, cedula, email, nombre, rol, cargo, departamento, avatar_url,
              activo, estado_aprobacion, ultimo_acceso, created_at
       FROM usuarios
       ORDER BY
         CASE WHEN estado_aprobacion = 'PENDIENTE' THEN 0 ELSE 1 END,
         created_at DESC`
    );

    const usuarios = rows.map(serializeUsuario);
    res.json({
      usuarios,
      pendientesCount: usuarios.filter((u) => u.estadoAprobacion === 'PENDIENTE').length
    });
  } catch (err) {
    next(err);
  }
});

// Actualizar perfil propio (usuario/correo, nombre, cédula, contraseña)
router.put('/mi-perfil', requireAuth, async (req, res, next) => {
  try {
    const input = miPerfilSchema.parse(req.body);

    const actualizado = await withTransaction(async (client) => {
      const { rows: curRows } = await client.query(
        `SELECT id, cedula, email, password_hash, nombre, rol, cargo, departamento,
                avatar_url, activo, estado_aprobacion, ultimo_acceso, created_at
         FROM usuarios WHERE id = $1 FOR UPDATE`,
        [req.user.id]
      );
      if (curRows.length === 0) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, 'Usuario no encontrado.');
      }
      const current = curRows[0];

      let nextPasswordHash = current.password_hash;
      if (input.passwordNueva) {
        if (!input.passwordActual) {
          throw new AppError(400, ERROR_CODES.VALIDATION_ERROR, 'Debes ingresar tu contraseña actual para cambiarla.');
        }
        const ok = await bcrypt.compare(input.passwordActual, current.password_hash);
        if (!ok) {
          throw new AppError(401, ERROR_CODES.UNAUTHORIZED, 'La contraseña actual no es correcta.');
        }
        nextPasswordHash = await bcrypt.hash(input.passwordNueva, 10);
      }

      const { rows } = await client.query(
        `UPDATE usuarios
         SET nombre = $1,
             email = $2,
             cedula = $3,
             password_hash = $4,
             updated_at = NOW()
         WHERE id = $5
         RETURNING id, cedula, email, nombre, rol, cargo, departamento,
                   avatar_url, activo, estado_aprobacion, ultimo_acceso, created_at`,
        [
          input.nombre ?? current.nombre,
          (input.email ?? current.email).toLowerCase(),
          (input.cedula ?? current.cedula).toUpperCase(),
          nextPasswordHash,
          req.user.id
        ]
      );

      await registrarAuditoria(client, {
        entidad: 'usuarios',
        entidadId: req.user.id,
        accion: 'UPDATE_PERFIL',
        usuarioId: req.user.id,
        rolUsuario: req.user.rol,
        estadoNuevo: {
          nombre: rows[0].nombre,
          email: rows[0].email,
          cambioPassword: Boolean(input.passwordNueva)
        },
        ipOrigen: req.ip
      });

      return serializeUsuario(rows[0]);
    });

    res.json({ user: actualizado });
  } catch (err) {
    next(err);
  }
});

// Admin: actualizar cualquier usuario (rol, correo, nombre, estado o restablecer contraseña)
router.put('/:id', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const input = adminUpdateUsuarioSchema.parse(req.body);

    const actualizado = await withTransaction(async (client) => {
      const { rows: curRows } = await client.query(
        `SELECT * FROM usuarios WHERE id = $1 FOR UPDATE`,
        [req.params.id]
      );
      if (curRows.length === 0) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, 'Usuario no encontrado.');
      }
      const current = curRows[0];

      const nextPasswordHash = input.passwordNueva
        ? await bcrypt.hash(input.passwordNueva, 10)
        : current.password_hash;

      const { rows } = await client.query(
        `UPDATE usuarios
         SET nombre = $1,
             email = $2,
             cedula = $3,
             cargo = $4,
             departamento = $5,
             rol = $6,
             activo = $7,
             password_hash = $8,
             updated_at = NOW()
         WHERE id = $9
         RETURNING id, cedula, email, nombre, rol, cargo, departamento,
                   avatar_url, activo, estado_aprobacion, ultimo_acceso, created_at`,
        [
          input.nombre ?? current.nombre,
          (input.email ?? current.email).toLowerCase(),
          (input.cedula ?? current.cedula).toUpperCase(),
          input.cargo !== undefined ? input.cargo : current.cargo,
          input.departamento !== undefined ? input.departamento : current.departamento,
          input.rol ?? current.rol,
          input.activo !== undefined ? input.activo : current.activo,
          nextPasswordHash,
          req.params.id
        ]
      );

      await registrarAuditoria(client, {
        entidad: 'usuarios',
        entidadId: req.params.id,
        accion: 'ADMIN_UPDATE_USUARIO',
        usuarioId: req.user.id,
        rolUsuario: req.user.rol,
        estadoNuevo: {
          nombre: rows[0].nombre,
          email: rows[0].email,
          rol: rows[0].rol,
          activo: rows[0].activo,
          resetPassword: Boolean(input.passwordNueva)
        },
        ipOrigen: req.ip
      });

      return serializeUsuario(rows[0]);
    });

    res.json({ user: actualizado });
  } catch (err) {
    next(err);
  }
});

// Admin: aprobar solicitud pendiente y asignar rol
router.patch('/:id/aprobar', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const { rol } = aprobarSchema.parse(req.body || {});

    const aprobado = await withTransaction(async (client) => {
      const { rows } = await client.query(
        `UPDATE usuarios
         SET rol = $1,
             activo = TRUE,
             estado_aprobacion = 'APROBADO',
             updated_at = NOW()
         WHERE id = $2
         RETURNING id, cedula, email, nombre, rol, cargo, departamento,
                   avatar_url, activo, estado_aprobacion, ultimo_acceso, created_at`,
        [rol, req.params.id]
      );

      if (rows.length === 0) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, 'Solicitud de usuario no encontrada.');
      }

      await registrarAuditoria(client, {
        entidad: 'usuarios',
        entidadId: req.params.id,
        accion: 'APROBAR_USUARIO',
        usuarioId: req.user.id,
        rolUsuario: req.user.rol,
        estadoNuevo: { rol, estadoAprobacion: 'APROBADO' },
        ipOrigen: req.ip
      });

      return serializeUsuario(rows[0]);
    });

    res.json({ user: aprobado });
  } catch (err) {
    next(err);
  }
});

// Admin: rechazar solicitud pendiente
router.patch('/:id/rechazar', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const rechazado = await withTransaction(async (client) => {
      const { rows } = await client.query(
        `UPDATE usuarios
         SET activo = FALSE,
             estado_aprobacion = 'RECHAZADO',
             updated_at = NOW()
         WHERE id = $1
         RETURNING id, cedula, email, nombre, rol, cargo, departamento,
                   avatar_url, activo, estado_aprobacion, ultimo_acceso, created_at`,
        [req.params.id]
      );

      if (rows.length === 0) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, 'Solicitud de usuario no encontrada.');
      }

      await registrarAuditoria(client, {
        entidad: 'usuarios',
        entidadId: req.params.id,
        accion: 'RECHAZAR_USUARIO',
        usuarioId: req.user.id,
        rolUsuario: req.user.rol,
        estadoNuevo: { estadoAprobacion: 'RECHAZADO' },
        ipOrigen: req.ip
      });

      return serializeUsuario(rows[0]);
    });

    res.json({ user: rechazado });
  } catch (err) {
    next(err);
  }
});

export default router;
