import crypto from 'node:crypto';
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { z } from 'zod';
import { env } from '../config/env.js';
import { query, withTransaction } from '../db/pool.js';
import { requireAuth } from '../middlewares/auth.js';
import { registrarAuditoria } from '../services/auditoriaService.js';
import { AppError, ERROR_CODES } from '../utils/errors.js';

const router = express.Router();

const REFRESH_COOKIE_NAME = 'iremujer_refresh';

const loginSchema = z.object({
  identifier: z.string().trim().min(3, 'Ingresa tu cédula o correo institucional.'),
  password: z.string().min(1, 'Ingresa tu contraseña.'),
  rememberMe: z.boolean().optional().default(true)
});

const demoSwitchSchema = z.object({
  role: z.enum(['Admin', 'Trabajador'])
});

const registerSchema = z.object({
  cedula: z.string().trim().min(5, 'Ingresa una cédula válida.'),
  email: z.string().trim().email('Ingresa un correo electrónico válido.'),
  nombre: z.string().trim().min(3, 'Ingresa tu nombre completo.'),
  cargo: z.string().trim().max(150).optional().default(''),
  departamento: z.string().trim().max(150).optional().default(''),
  password: z.string().min(6, 'La contraseña debe tener al menos 6 caracteres.')
});

function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function signAccessToken(user) {
  return jwt.sign(
    {
      sub: user.id,
      rol: user.rol,
      nombre: user.nombre
    },
    env.JWT_ACCESS_SECRET,
    { expiresIn: env.JWT_ACCESS_EXPIRES_IN }
  );
}

function serializeUser(row) {
  return {
    id: row.id,
    cedula: row.cedula,
    email: row.email,
    nombre: row.nombre,
    rol: row.rol,
    cargo: row.cargo,
    departamento: row.departamento,
    avatar: row.avatar_url || row.avatar || null
  };
}

function setRefreshCookie(res, token, rememberMe = true) {
  const maxAgeMs = env.JWT_REFRESH_EXPIRES_DAYS * 24 * 60 * 60 * 1000;
  res.cookie(REFRESH_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: env.NODE_ENV === 'production' ? 'none' : 'lax',
    secure: env.NODE_ENV === 'production',
    path: '/api/v1/auth',
    ...(rememberMe ? { maxAge: maxAgeMs } : {})
  });
}

async function issueSession(client, user, req, res, rememberMe = true) {
  const accessToken = signAccessToken(user);
  const rawRefresh = crypto.randomBytes(48).toString('hex');
  const expiraEn = new Date(Date.now() + env.JWT_REFRESH_EXPIRES_DAYS * 24 * 60 * 60 * 1000);

  await client.query(
    `INSERT INTO sesiones_refresh (usuario_id, token_hash, user_agent, ip_origen, expira_en)
     VALUES ($1, $2, $3, $4, $5)`,
    [user.id, hashToken(rawRefresh), req.headers['user-agent'] || null, req.ip || null, expiraEn]
  );

  setRefreshCookie(res, rawRefresh, rememberMe);
  return accessToken;
}

router.post('/login', async (req, res, next) => {
  try {
    const { identifier, password, rememberMe } = loginSchema.parse(req.body);
    const cleanEmail = identifier.toLowerCase();
    const cleanCedula = identifier.replace(/[^A-Za-z0-9]/g, '').toUpperCase();

    const { rows } = await query(
      `SELECT id, cedula, email, password_hash, nombre, rol, cargo, departamento,
              avatar_url, activo, estado_aprobacion, intentos_fallidos, bloqueado_hasta
       FROM usuarios
       WHERE LOWER(email) = $1 OR cedula_normalizada = $2
       LIMIT 1`,
      [cleanEmail, cleanCedula]
    );

    if (rows.length === 0) {
      throw new AppError(401, ERROR_CODES.UNAUTHORIZED, 'Cédula, correo o contraseña incorrectos.');
    }

    const user = rows[0];

    if (user.estado_aprobacion === 'PENDIENTE') {
      throw new AppError(
        403,
        ERROR_CODES.UNAUTHORIZED,
        'Tu solicitud de acceso está pendiente de aprobación por el Administrador.'
      );
    }

    if (user.estado_aprobacion === 'RECHAZADO') {
      throw new AppError(
        403,
        ERROR_CODES.UNAUTHORIZED,
        'Tu solicitud de acceso fue rechazada. Comunícate con la Dirección de IREMUJER.'
      );
    }

    if (!user.activo) {
      throw new AppError(403, ERROR_CODES.UNAUTHORIZED, 'Tu cuenta institucional se encuentra inactiva.');
    }

    if (user.bloqueado_hasta && new Date(user.bloqueado_hasta) > new Date()) {
      throw new AppError(
        429,
        ERROR_CODES.ACCOUNT_LOCKED,
        'Cuenta bloqueada temporalmente por múltiples intentos fallidos. Intenta nuevamente en unos minutos.'
      );
    }

    const passwordOk = await bcrypt.compare(password, user.password_hash);
    if (!passwordOk) {
      const nextIntentos = (user.intentos_fallidos || 0) + 1;
      const bloqueadoHasta = nextIntentos >= 5 ? new Date(Date.now() + 15 * 60 * 1000) : null;

      await query(
        `UPDATE usuarios
         SET intentos_fallidos = $1, bloqueado_hasta = $2, updated_at = NOW()
         WHERE id = $3`,
        [nextIntentos, bloqueadoHasta, user.id]
      );

      throw new AppError(401, ERROR_CODES.UNAUTHORIZED, 'Cédula, correo o contraseña incorrectos.');
    }

    const accessToken = await withTransaction(async (client) => {
      await client.query(
        `UPDATE usuarios
         SET intentos_fallidos = 0, bloqueado_hasta = NULL, ultimo_acceso = NOW(), updated_at = NOW()
         WHERE id = $1`,
        [user.id]
      );

      const token = await issueSession(client, user, req, res, rememberMe);

      await registrarAuditoria(client, {
        entidad: 'usuarios',
        entidadId: user.id,
        accion: 'LOGIN',
        usuarioId: user.id,
        rolUsuario: user.rol,
        ipOrigen: req.ip
      });

      return token;
    });

    res.json({
      user: serializeUser(user),
      accessToken,
      demoMode: env.ALLOW_DEMO_SWITCH
    });
  } catch (err) {
    next(err);
  }
});

router.post('/demo-switch', async (req, res, next) => {
  try {
    if (!env.ALLOW_DEMO_SWITCH) {
      throw new AppError(403, ERROR_CODES.ACCESO_RESTRINGIDO_ADMIN, 'El conmutador rápido de demostración está deshabilitado.');
    }

    const { role } = demoSwitchSchema.parse(req.body);
    const { rows } = await query(
      `SELECT id, cedula, email, nombre, rol, cargo, departamento, avatar_url
       FROM usuarios
       WHERE rol = $1 AND activo = TRUE
       ORDER BY created_at ASC
       LIMIT 1`,
      [role]
    );

    if (rows.length === 0) {
      throw new AppError(404, ERROR_CODES.NOT_FOUND, `No hay usuario activo con rol ${role}.`);
    }

    const user = rows[0];
    const accessToken = await withTransaction(async (client) => {
      return issueSession(client, user, req, res, true);
    });

    res.json({
      user: serializeUser(user),
      accessToken,
      demoMode: env.ALLOW_DEMO_SWITCH
    });
  } catch (err) {
    next(err);
  }
});

router.post('/refresh', async (req, res, next) => {
  try {
    const rawRefresh = req.cookies?.[REFRESH_COOKIE_NAME];
    if (!rawRefresh) {
      throw new AppError(401, ERROR_CODES.UNAUTHORIZED, 'No hay sesión activa para renovar.');
    }

    const tokenHash = hashToken(rawRefresh);
    const result = await withTransaction(async (client) => {
      const { rows } = await client.query(
        `SELECT s.id AS sesion_id, s.expira_en, s.revocada_en,
                u.id, u.cedula, u.email, u.nombre, u.rol, u.cargo, u.departamento, u.avatar_url, u.activo
         FROM sesiones_refresh s
         JOIN usuarios u ON u.id = s.usuario_id
         WHERE s.token_hash = $1
         LIMIT 1`,
        [tokenHash]
      );

      if (rows.length === 0) {
        throw new AppError(401, ERROR_CODES.UNAUTHORIZED, 'Refresh token inválido.');
      }

      const row = rows[0];
      if (row.revocada_en || new Date(row.expira_en) <= new Date() || !row.activo) {
        throw new AppError(401, ERROR_CODES.UNAUTHORIZED, 'Tu sesión expiró. Inicia sesión nuevamente.');
      }

      // Rotación segura de token
      await client.query(`UPDATE sesiones_refresh SET revocada_en = NOW() WHERE id = $1`, [row.sesion_id]);
      const accessToken = await issueSession(client, row, req, res, true);

      return { user: serializeUser(row), accessToken };
    });

    res.json({ ...result, demoMode: env.ALLOW_DEMO_SWITCH });
  } catch (err) {
    next(err);
  }
});

router.post('/logout', async (req, res, next) => {
  try {
    const rawRefresh = req.cookies?.[REFRESH_COOKIE_NAME];
    if (rawRefresh) {
      await query(
        `UPDATE sesiones_refresh SET revocada_en = NOW() WHERE token_hash = $1 AND revocada_en IS NULL`,
        [hashToken(rawRefresh)]
      );
    }

    res.clearCookie(REFRESH_COOKIE_NAME, {
      httpOnly: true,
      sameSite: env.NODE_ENV === 'production' ? 'none' : 'lax',
      secure: env.NODE_ENV === 'production',
      path: '/api/v1/auth'
    });

    res.json({ success: true });
  } catch (err) {
    next(err);
  }
});

router.post('/register', async (req, res, next) => {
  try {
    const input = registerSchema.parse(req.body);
    const cleanEmail = input.email.toLowerCase();
    const cleanCedulaNorm = input.cedula.replace(/[^A-Za-z0-9]/g, '').toUpperCase();

    const existsRes = await query(
      `SELECT id FROM usuarios WHERE LOWER(email) = $1 OR cedula_normalizada = $2 LIMIT 1`,
      [cleanEmail, cleanCedulaNorm]
    );

    if (existsRes.rows.length > 0) {
      throw new AppError(
        409,
        'DUPLICATE_RECORD',
        'Ya existe una cuenta o solicitud registrada con esa cédula o correo electrónico.'
      );
    }

    const passwordHash = await bcrypt.hash(input.password, 10);

    const created = await withTransaction(async (client) => {
      const { rows } = await client.query(
        `INSERT INTO usuarios (
           cedula, email, password_hash, nombre, rol, cargo, departamento,
           activo, estado_aprobacion
         )
         VALUES ($1, $2, $3, $4, 'Trabajador', $5, $6, FALSE, 'PENDIENTE')
         RETURNING id, cedula, email, nombre, rol, cargo, departamento, estado_aprobacion`,
        [
          input.cedula.toUpperCase(),
          cleanEmail,
          passwordHash,
          input.nombre,
          input.cargo || null,
          input.departamento || null
        ]
      );

      await registrarAuditoria(client, {
        entidad: 'usuarios',
        entidadId: rows[0].id,
        accion: 'SOLICITUD_ACCESO',
        estadoNuevo: rows[0],
        ipOrigen: req.ip
      });

      return rows[0];
    });

    res.status(201).json({
      message: 'Solicitud enviada con éxito. Un administrador revisará tu acceso y te asignará un rol.',
      solicitud: created
    });
  } catch (err) {
    next(err);
  }
});

router.get('/me', requireAuth, (req, res) => {
  res.json({
    user: serializeUser(req.user),
    demoMode: env.ALLOW_DEMO_SWITCH
  });
});

export default router;
