import express from 'express';
import { z } from 'zod';
import { query, withTransaction } from '../db/pool.js';
import { requireAuth, requireAdmin } from '../middlewares/auth.js';
import { registrarAuditoria } from '../services/auditoriaService.js';
import { AppError, ERROR_CODES } from '../utils/errors.js';
import { ESTADOS_REPORTE, ROLES, isUuid, sanitizeCsvCell } from '../utils/constants.js';

const router = express.Router();

const createOrUpdateSchema = z.object({
  actividadId: z.string().trim().optional(),
  actividadCodigo: z.string().trim().optional(),
  fecha: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'La fecha debe tener formato YYYY-MM-DD.'),
  municipioId: z.string().trim().optional(),
  municipio: z.string().trim().optional(),
  parroquiaId: z.string().trim().optional(),
  parroquia: z.string().trim().optional(),
  comunaId: z.string().uuid().nullable().optional(),
  comuna: z.string().trim().nullable().optional(),
  direccionLugar: z.string().trim().min(3, 'Ingresa la dirección o lugar donde se ejecutó la actividad.').max(300),
  descripcion: z.string().trim().min(3, 'Ingresa una descripción válida de la actividad.'),
  observacionesCampo: z.string().trim().nullable().optional(),
  detalles: z.record(z.any()).optional().default({}),
  totalBeneficiarios: z.coerce
    .number()
    .int('El total de beneficiarios debe ser un número entero.')
    .min(1, 'El total de beneficiarias o atendidos debe ser mayor a cero.')
    .max(50000, 'El total excede el límite permitido por reporte.'),
  estado: z.enum([ESTADOS_REPORTE.PENDIENTE, ESTADOS_REPORTE.ENTREGADO]).optional(),
  responsablesIds: z.array(z.string().uuid()).optional(),
  responsables: z.array(z.string().trim().min(2)).optional(),
  responsablePrincipal: z.string().trim().optional(),
  responsable: z.string().trim().optional(),
  version: z.coerce.number().int().positive().optional()
});

const toggleEstadoSchema = z.object({
  estadoObjetivo: z.enum([ESTADOS_REPORTE.PENDIENTE, ESTADOS_REPORTE.ENTREGADO]).optional(),
  version: z.coerce.number().int().positive().optional(),
  motivo: z.string().trim().max(300).optional()
});

const REPORTES_SELECT_BASE = `
  SELECT
    r.id,
    r.codigo_reporte,
    r.programa_id,
    r.actividad_id,
    a.codigo AS actividad_codigo,
    a.nombre AS actividad_nombre,
    TO_CHAR(r.fecha, 'YYYY-MM-DD') AS fecha,
    r.anio_fiscal,
    r.mes_num,
    r.mes,
    r.trimestre,
    r.semestre,
    r.municipio_id,
    m.nombre AS municipio,
    r.parroquia_id,
    p.nombre AS parroquia,
    r.comuna_id,
    c.nombre AS comuna_nombre,
    r.direccion_lugar,
    r.descripcion,
    r.observaciones_campo,
    r.detalles,
    r.total_beneficiarios,
    r.estado,
    r.requiere_soporte_fisico,
    TO_CHAR(r.soporte_fisico_fecha, 'YYYY-MM-DD') AS soporte_fisico_fecha,
    r.soporte_fisico_recibido_por AS soporte_recibido_por_id,
    rec.nombre AS soporte_recibido_por_nombre,
    r.creado_por,
    r.version,
    r.created_at,
    r.updated_at,
    COALESCE(
      (
        SELECT json_agg(
          json_build_object(
            'usuarioId', rr.usuario_id,
            'nombre', COALESCE(u.nombre, rr.nombre_externo),
            'esPrincipal', rr.es_principal
          )
          ORDER BY rr.es_principal DESC, rr.orden ASC
        )
        FROM reporte_responsables rr
        LEFT JOIN usuarios u ON u.id = rr.usuario_id
        WHERE rr.reporte_id = r.id
      ),
      '[]'::json
    ) AS responsables_detalle
  FROM reportes r
  JOIN actividades a ON a.id = r.actividad_id
  JOIN municipios m ON m.id = r.municipio_id
  JOIN parroquias p ON p.id = r.parroquia_id
  LEFT JOIN comunas c ON c.id = r.comuna_id
  LEFT JOIN usuarios rec ON rec.id = r.soporte_fisico_recibido_por
`;

function serializeReporte(row) {
  const responsablesDetalle = Array.isArray(row.responsables_detalle) ? row.responsables_detalle : [];
  const responsablesNombres = responsablesDetalle.map((d) => d.nombre).filter(Boolean);
  const principal = responsablesDetalle.find((d) => d.esPrincipal)?.nombre || responsablesNombres[0] || 'Sin asignar';

  return {
    id: row.codigo_reporte,
    uuid: row.id,
    codigoReporte: row.codigo_reporte,
    programaId: row.programa_id,
    actividadId: row.actividad_id,
    actividadCodigo: row.actividad_codigo,
    actividadNombre: row.actividad_nombre,
    fecha: row.fecha,
    anioFiscal: row.anio_fiscal,
    mesNum: row.mes_num,
    mes: row.mes,
    trimestre: row.trimestre,
    semestre: row.semestre,
    municipioId: row.municipio_id,
    municipio: row.municipio,
    parroquiaId: row.parroquia_id,
    parroquia: row.parroquia,
    comunaId: row.comuna_id,
    comuna: row.comuna_nombre || 'Sin Comuna Asignada',
    direccionLugar: row.direccion_lugar,
    responsables: responsablesNombres,
    responsablesDetalle,
    responsablePrincipal: principal,
    descripcion: row.descripcion,
    observacionesCampo: row.observaciones_campo || '',
    detalles: row.detalles || {},
    totalBeneficiarios: row.total_beneficiarios,
    estado: row.estado,
    requiereSoporteFisico: row.requiere_soporte_fisico,
    soporteFisicoFecha: row.soporte_fisico_fecha || null,
    soporteFisicoRecibidoPor: row.soporte_recibido_por_nombre || null,
    creadoPorId: row.creado_por,
    version: row.version,
    creadoEn: row.created_at,
    actualizadoEn: row.updated_at
  };
}

function buildWhereClause(qs, startIdx = 1) {
  const conditions = ['r.deleted_at IS NULL'];
  const params = [];
  let idx = startIdx;

  if (qs.actividadCodigo) {
    conditions.push(`a.codigo = $${idx++}`);
    params.push(qs.actividadCodigo);
  }
  if (qs.actividadId) {
    conditions.push(`r.actividad_id = $${idx++}`);
    params.push(qs.actividadId);
  }
  if (qs.estado && qs.estado !== 'TODOS') {
    conditions.push(`r.estado = $${idx++}`);
    params.push(qs.estado);
  }
  if (qs.anio && qs.anio !== 'TODOS') {
    conditions.push(`r.anio_fiscal = $${idx++}`);
    params.push(Number(qs.anio));
  }
  if (qs.periodo && qs.periodo !== 'TODOS') {
    conditions.push(`(LOWER(r.mes) = LOWER($${idx}::text) OR r.trimestre = $${idx}::varchar OR r.semestre = $${idx}::varchar)`);
    params.push(qs.periodo);
    idx++;
  }
  if (qs.fechaDesde) {
    conditions.push(`r.fecha >= $${idx++}::date`);
    params.push(qs.fechaDesde);
  }
  if (qs.fechaHasta) {
    conditions.push(`r.fecha <= $${idx++}::date`);
    params.push(qs.fechaHasta);
  }
  if (qs.municipioId) {
    conditions.push(`r.municipio_id = $${idx++}`);
    params.push(qs.municipioId);
  } else if (qs.municipio) {
    conditions.push(`m.nombre = $${idx++}`);
    params.push(qs.municipio);
  }
  if (qs.parroquiaId) {
    conditions.push(`r.parroquia_id = $${idx++}`);
    params.push(qs.parroquiaId);
  } else if (qs.parroquia) {
    conditions.push(`p.nombre = $${idx++}`);
    params.push(qs.parroquia);
  }
  if (qs.comunaId) {
    conditions.push(`r.comuna_id = $${idx++}`);
    params.push(qs.comunaId);
  } else if (qs.comuna) {
    conditions.push(`c.nombre = $${idx++}`);
    params.push(qs.comuna);
  }
  if (qs.responsableUsuarioId) {
    conditions.push(
      `(r.creado_por = $${idx}::uuid OR EXISTS (SELECT 1 FROM reporte_responsables rr WHERE rr.reporte_id = r.id AND rr.usuario_id = $${idx}::uuid))`
    );
    params.push(qs.responsableUsuarioId);
    idx++;
  }
  if (qs.q && qs.q.trim()) {
    const pattern = `%${qs.q.trim()}%`;
    conditions.push(
      `(
        r.codigo_reporte ILIKE $${idx}
        OR r.descripcion ILIKE $${idx}
        OR r.direccion_lugar ILIKE $${idx}
        OR m.nombre ILIKE $${idx}
        OR p.nombre ILIKE $${idx}
        OR COALESCE(c.nombre, '') ILIKE $${idx}
        OR EXISTS (
          SELECT 1 FROM reporte_responsables rr
          LEFT JOIN usuarios u ON u.id = rr.usuario_id
          WHERE rr.reporte_id = r.id AND COALESCE(u.nombre, rr.nombre_externo, '') ILIKE $${idx}
        )
      )`
    );
    params.push(pattern);
    idx++;
  }

  return { whereSql: conditions.join(' AND '), params, nextIdx: idx };
}

async function resolveActividad(client, input) {
  let res;
  if (input.actividadId) {
    res = await client.query(
      `SELECT id, programa_id, codigo, requiere_soporte_fisico, esquema_detalles FROM actividades WHERE id = $1 AND activo = TRUE`,
      [input.actividadId]
    );
  } else if (input.actividadCodigo) {
    res = await client.query(
      `SELECT id, programa_id, codigo, requiere_soporte_fisico, esquema_detalles FROM actividades WHERE codigo = $1 AND activo = TRUE`,
      [input.actividadCodigo]
    );
  } else {
    throw new AppError(400, ERROR_CODES.VALIDATION_ERROR, 'Debes indicar actividadId o actividadCodigo.');
  }

  if (res.rows.length === 0) {
    throw new AppError(404, ERROR_CODES.NOT_FOUND, 'La actividad seleccionada no existe o no está activa.');
  }
  return res.rows[0];
}

async function resolveTerritorio(client, input) {
  let munRes;
  if (input.municipioId) {
    munRes = await client.query(`SELECT id, nombre FROM municipios WHERE id = $1 AND activo = TRUE`, [input.municipioId]);
  } else if (input.municipio) {
    munRes = await client.query(`SELECT id, nombre FROM municipios WHERE nombre = $1 AND activo = TRUE`, [input.municipio]);
  } else {
    throw new AppError(400, ERROR_CODES.VALIDATION_ERROR, 'El municipio es obligatorio.');
  }
  if (munRes.rows.length === 0) {
    throw new AppError(422, ERROR_CODES.TERRITORIO_INVALIDO, 'El municipio seleccionado no es válido.');
  }
  const municipioId = munRes.rows[0].id;

  let parrRes;
  if (input.parroquiaId) {
    parrRes = await client.query(
      `SELECT id, nombre FROM parroquias WHERE id = $1 AND municipio_id = $2 AND activo = TRUE`,
      [input.parroquiaId, municipioId]
    );
  } else if (input.parroquia) {
    parrRes = await client.query(
      `SELECT id, nombre FROM parroquias WHERE nombre = $1 AND municipio_id = $2 AND activo = TRUE`,
      [input.parroquia, municipioId]
    );
  } else {
    throw new AppError(400, ERROR_CODES.VALIDATION_ERROR, 'La parroquia es obligatoria.');
  }
  if (parrRes.rows.length === 0) {
    throw new AppError(
      422,
      ERROR_CODES.TERRITORIO_INVALIDO,
      'La parroquia seleccionada no pertenece al municipio especificado.'
    );
  }
  const parroquiaId = parrRes.rows[0].id;

  let comunaId = null;
  if (input.comunaId) {
    const comRes = await client.query(
      `SELECT id FROM comunas WHERE id = $1 AND parroquia_id = $2 AND activo = TRUE`,
      [input.comunaId, parroquiaId]
    );
    if (comRes.rows.length === 0) {
      throw new AppError(422, ERROR_CODES.TERRITORIO_INVALIDO, 'La comuna seleccionada no pertenece a la parroquia.');
    }
    comunaId = comRes.rows[0].id;
  } else if (input.comuna && input.comuna !== 'Sin Comuna Asignada') {
    const comRes = await client.query(
      `SELECT id FROM comunas WHERE nombre = $1 AND parroquia_id = $2 AND activo = TRUE`,
      [input.comuna, parroquiaId]
    );
    if (comRes.rows.length === 0) {
      throw new AppError(422, ERROR_CODES.TERRITORIO_INVALIDO, 'La comuna seleccionada no pertenece a la parroquia.');
    }
    comunaId = comRes.rows[0].id;
  }

  return { municipioId, parroquiaId, comunaId };
}

async function syncResponsables(client, reporteId, input, currentUser) {
  await client.query(`DELETE FROM reporte_responsables WHERE reporte_id = $1`, [reporteId]);

  const items = [];
  if (Array.isArray(input.responsablesIds) && input.responsablesIds.length > 0) {
    for (const uid of input.responsablesIds) {
      items.push({ usuarioId: uid, nombreExterno: null });
    }
  }

  const rawNombres = [];
  if (Array.isArray(input.responsables) && input.responsables.length > 0) {
    for (const n of input.responsables) {
      n.split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .forEach((s) => rawNombres.push(s));
    }
  } else if (input.responsablePrincipal || input.responsable) {
    const source = input.responsablePrincipal || input.responsable;
    source
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
      .forEach((s) => rawNombres.push(s));
  }

  if (items.length === 0 && rawNombres.length > 0) {
    for (const nombre of rawNombres) {
      const { rows } = await client.query(
        `SELECT id FROM usuarios WHERE LOWER(nombre) = LOWER($1) AND activo = TRUE LIMIT 1`,
        [nombre]
      );
      if (rows.length > 0) {
        items.push({ usuarioId: rows[0].id, nombreExterno: null });
      } else {
        items.push({ usuarioId: null, nombreExterno: nombre });
      }
    }
  }

  if (items.length === 0) {
    items.push({ usuarioId: currentUser.id, nombreExterno: null });
  }

  for (let i = 0; i < items.length; i++) {
    await client.query(
      `INSERT INTO reporte_responsables (reporte_id, usuario_id, nombre_externo, es_principal, orden)
       VALUES ($1, $2, $3, $4, $5)`,
      [reporteId, items[i].usuarioId, items[i].nombreExterno, i === 0, i + 1]
    );
  }
}

async function fetchReporteByIdentifier(clientOrPool, identifier) {
  const byUuid = isUuid(identifier);
  const { rows } = await clientOrPool.query(
    `${REPORTES_SELECT_BASE}
     WHERE r.deleted_at IS NULL AND ${byUuid ? 'r.id = $1' : 'r.codigo_reporte = $1'}
     LIMIT 1`,
    [identifier]
  );
  return rows[0] || null;
}

router.get('/', requireAuth, async (req, res, next) => {
  try {
    const page = Math.max(1, Number(req.query.page) || 1);
    const limit = Math.min(1000, Math.max(1, Number(req.query.limit) || 50));
    const offset = (page - 1) * limit;

    const { whereSql, params, nextIdx } = buildWhereClause(req.query);

    const listSql = `
      ${REPORTES_SELECT_BASE}
      WHERE ${whereSql}
      ORDER BY r.fecha DESC, r.created_at DESC
      LIMIT $${nextIdx} OFFSET $${nextIdx + 1}
    `;

    // KPIs sobre el universo filtrado por actividad (sin restringir por estado para alimentar las píldoras)
    const kpisParams = [];
    const kpisConditions = ['r.deleted_at IS NULL'];
    let kIdx = 1;
    if (req.query.actividadCodigo) {
      kpisConditions.push(`a.codigo = $${kIdx++}`);
      kpisParams.push(req.query.actividadCodigo);
    }
    if (req.query.anio && req.query.anio !== 'TODOS') {
      kpisConditions.push(`r.anio_fiscal = $${kIdx++}`);
      kpisParams.push(Number(req.query.anio));
    }
    if (req.query.periodo && req.query.periodo !== 'TODOS') {
      kpisConditions.push(`(LOWER(r.mes) = LOWER($${kIdx}::text) OR r.trimestre = $${kIdx}::varchar OR r.semestre = $${kIdx}::varchar)`);
      kpisParams.push(req.query.periodo);
      kIdx++;
    }

    const kpisSql = `
      SELECT
        COALESCE(SUM(r.total_beneficiarios), 0)::int AS total_beneficiarios,
        COUNT(*)::int AS total_reportes,
        COUNT(*) FILTER (WHERE r.estado = 'ENTREGADO')::int AS entregados,
        COUNT(*) FILTER (WHERE r.estado = 'PENDIENTE')::int AS pendientes
      FROM reportes r
      JOIN actividades a ON a.id = r.actividad_id
      WHERE ${kpisConditions.join(' AND ')}
    `;

    const countSql = `
      SELECT COUNT(*)::int AS total
      FROM reportes r
      JOIN actividades a ON a.id = r.actividad_id
      JOIN municipios m ON m.id = r.municipio_id
      JOIN parroquias p ON p.id = r.parroquia_id
      LEFT JOIN comunas c ON c.id = r.comuna_id
      WHERE ${whereSql}
    `;

    const [listRes, countRes, kpisRes] = await Promise.all([
      query(listSql, [...params, limit, offset]),
      query(countSql, params),
      query(kpisSql, kpisParams)
    ]);

    const total = countRes.rows[0]?.total || 0;
    const kRow = kpisRes.rows[0] || {};

    res.json({
      items: listRes.rows.map(serializeReporte),
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.max(1, Math.ceil(total / limit))
      },
      kpis: {
        totalBeneficiarios: kRow.total_beneficiarios || 0,
        totalReportes: kRow.total_reportes || 0,
        entregados: kRow.entregados || 0,
        pendientes: kRow.pendientes || 0
      }
    });
  } catch (err) {
    next(err);
  }
});

router.get('/export/csv', requireAuth, async (req, res, next) => {
  try {
    const { whereSql, params } = buildWhereClause(req.query);
    const { rows } = await query(
      `${REPORTES_SELECT_BASE}
       WHERE ${whereSql}
       ORDER BY r.fecha DESC, r.created_at DESC`,
      params
    );

    const headers = [
      'ID',
      'Fecha',
      'Responsable(s)',
      'Municipio',
      'Parroquia',
      'Comuna',
      'Direccion o Lugar',
      'Descripcion de la Actividad',
      'Total Beneficiarias',
      'Estado Soporte Fisico'
    ];

    const lines = [headers.map(sanitizeCsvCell).join(';')];
    for (const row of rows) {
      const rep = serializeReporte(row);
      lines.push(
        [
          rep.id,
          rep.fecha,
          rep.responsables.join(', ') || rep.responsablePrincipal,
          rep.municipio,
          rep.parroquia,
          rep.comuna,
          rep.direccionLugar,
          rep.descripcion,
          rep.totalBeneficiarios,
          rep.estado
        ]
          .map(sanitizeCsvCell)
          .join(';')
      );
    }

    const csvContent = '\uFEFF' + lines.join('\r\n');
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="IREMUJER_Reportes_${new Date().toISOString().split('T')[0]}.csv"`);
    res.send(csvContent);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', requireAuth, async (req, res, next) => {
  try {
    const row = await fetchReporteByIdentifier({ query }, req.params.id);
    if (!row) {
      throw new AppError(404, ERROR_CODES.NOT_FOUND, `Reporte ${req.params.id} no encontrado.`);
    }
    res.json({ reporte: serializeReporte(row) });
  } catch (err) {
    next(err);
  }
});

router.post('/', requireAuth, async (req, res, next) => {
  try {
    const input = createOrUpdateSchema.parse(req.body);

    const creado = await withTransaction(async (client) => {
      const act = await resolveActividad(client, input);
      if (act.esquema_detalles?.soloAdmin && req.user.rol !== ROLES.ADMIN) {
        throw new AppError(
          403,
          ERROR_CODES.ACCESO_RESTRINGIDO_ADMIN,
          'Las actividades administrativas del Programa 01 son de registro exclusivo del Administrador.'
        );
      }

      const territorio = await resolveTerritorio(client, input);

      let estadoFinal = ESTADOS_REPORTE.PENDIENTE;
      let recibidoPorId = null;

      if (!act.requiere_soporte_fisico) {
        estadoFinal = ESTADOS_REPORTE.ENTREGADO;
      } else if (req.user.rol === ROLES.ADMIN && input.estado === ESTADOS_REPORTE.ENTREGADO) {
        estadoFinal = ESTADOS_REPORTE.ENTREGADO;
        recibidoPorId = req.user.id;
      }

      const { rows: insRows } = await client.query(
        `INSERT INTO reportes (
           codigo_reporte, programa_id, actividad_id, fecha,
           municipio_id, parroquia_id, comuna_id, direccion_lugar,
           descripcion, observaciones_campo, detalles, total_beneficiarios,
           estado, requiere_soporte_fisico, soporte_fisico_recibido_por,
           creado_por
         )
         VALUES ('', $1, $2, $3::date, $4, $5, $6, $7, $8, $9, $10::jsonb, $11, $12, $13, $14, $15)
         RETURNING id`,
        [
          act.programa_id,
          act.id,
          input.fecha,
          territorio.municipioId,
          territorio.parroquiaId,
          territorio.comunaId,
          input.direccionLugar,
          input.descripcion,
          input.observacionesCampo || null,
          JSON.stringify(input.detalles || {}),
          input.totalBeneficiarios,
          estadoFinal,
          act.requiere_soporte_fisico,
          recibidoPorId,
          req.user.id
        ]
      );

      const newId = insRows[0].id;
      await syncResponsables(client, newId, input, req.user);

      const fullRow = await fetchReporteByIdentifier(client, newId);
      const serialized = serializeReporte(fullRow);

      await registrarAuditoria(client, {
        entidad: 'reportes',
        entidadId: serialized.codigoReporte,
        accion: 'CREATE',
        usuarioId: req.user.id,
        rolUsuario: req.user.rol,
        estadoNuevo: serialized,
        ipOrigen: req.ip
      });

      return serialized;
    });

    res.status(201).json({ reporte: creado });
  } catch (err) {
    next(err);
  }
});

router.put('/:id', requireAuth, async (req, res, next) => {
  try {
    const input = createOrUpdateSchema.parse(req.body);

    const actualizado = await withTransaction(async (client) => {
      const existing = await fetchReporteByIdentifier(client, req.params.id);
      if (!existing) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, `Reporte ${req.params.id} no encontrado.`);
      }

      if (input.version !== undefined && input.version !== existing.version) {
        throw new AppError(
          409,
          ERROR_CODES.VERSION_CONFLICT,
          'Este reporte fue modificado por otro usuario. Recarga los datos antes de guardar.'
        );
      }

      // RBAC: Trabajador solo puede editar reportes donde sea autor/responsable y que sigan PENDIENTE (o sin soporte físico)
      if (req.user.rol !== ROLES.ADMIN) {
        const esAutor =
          existing.creado_por === req.user.id ||
          (existing.responsables_detalle || []).some((r) => r.usuarioId === req.user.id);

        if (!esAutor) {
          throw new AppError(
            403,
            ERROR_CODES.ACCESO_RESTRINGIDO_AUTOR,
            'Solo puedes editar reportes registrados o asignados a tu nombre.'
          );
        }

        if (existing.requiere_soporte_fisico && existing.estado === ESTADOS_REPORTE.ENTREGADO) {
          throw new AppError(
            403,
            ERROR_CODES.REPORTE_BLOQUEADO_AUDITADO,
            'Este reporte ya fue auditado en físico (ENTREGADO) y no puede editarse.'
          );
        }
      }

      const act =
        input.actividadId || input.actividadCodigo
          ? await resolveActividad(client, input)
          : {
              id: existing.actividad_id,
              programa_id: existing.programa_id,
              requiere_soporte_fisico: existing.requiere_soporte_fisico
            };

      if (req.user.rol !== ROLES.ADMIN && act.esquema_detalles?.soloAdmin) {
        throw new AppError(
          403,
          ERROR_CODES.ACCESO_RESTRINGIDO_ADMIN,
          'Las actividades administrativas del Programa 01 son de edición exclusiva del Administrador.'
        );
      }

      const territorio = await resolveTerritorio(client, input);

      let nextEstado = existing.estado;
      let nextRecibidoPor = existing.soporte_recibido_por_id;
      let nextFechaSoporte = existing.soporte_fisico_fecha;

      if (!act.requiere_soporte_fisico) {
        nextEstado = ESTADOS_REPORTE.ENTREGADO;
        nextRecibidoPor = null;
        nextFechaSoporte = null;
      } else if (req.user.rol === ROLES.ADMIN && input.estado) {
        nextEstado = input.estado;
        if (nextEstado === ESTADOS_REPORTE.ENTREGADO) {
          nextRecibidoPor = existing.soporte_recibido_por_id || req.user.id;
        } else {
          nextRecibidoPor = null;
          nextFechaSoporte = null;
        }
      }

      const antes = serializeReporte(existing);

      await client.query(
        `UPDATE reportes
         SET programa_id = $1,
             actividad_id = $2,
             fecha = $3::date,
             municipio_id = $4,
             parroquia_id = $5,
             comuna_id = $6,
             direccion_lugar = $7,
             descripcion = $8,
             observaciones_campo = $9,
             detalles = $10::jsonb,
             total_beneficiarios = $11,
             estado = $12,
             soporte_fisico_fecha = $13::date,
             soporte_fisico_recibido_por = $14,
             actualizado_por = $15
         WHERE id = $16`,
        [
          act.programa_id,
          act.id,
          input.fecha,
          territorio.municipioId,
          territorio.parroquiaId,
          territorio.comunaId,
          input.direccionLugar,
          input.descripcion,
          input.observacionesCampo || null,
          JSON.stringify(input.detalles || {}),
          input.totalBeneficiarios,
          nextEstado,
          nextFechaSoporte,
          nextRecibidoPor,
          req.user.id,
          existing.id
        ]
      );

      await syncResponsables(client, existing.id, input, req.user);

      const fullRow = await fetchReporteByIdentifier(client, existing.id);
      const despues = serializeReporte(fullRow);

      await registrarAuditoria(client, {
        entidad: 'reportes',
        entidadId: despues.codigoReporte,
        accion: 'UPDATE',
        usuarioId: req.user.id,
        rolUsuario: req.user.rol,
        estadoAnterior: antes,
        estadoNuevo: despues,
        ipOrigen: req.ip
      });

      return despues;
    });

    res.json({ reporte: actualizado });
  } catch (err) {
    next(err);
  }
});

router.patch('/:id/estado-fisico', requireAuth, async (req, res, next) => {
  try {
    const input = toggleEstadoSchema.parse(req.body || {});

    const resultado = await withTransaction(async (client) => {
      const existing = await fetchReporteByIdentifier(client, req.params.id);
      if (!existing) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, `Reporte ${req.params.id} no encontrado.`);
      }

      if (!existing.requiere_soporte_fisico) {
        throw new AppError(
          422,
          ERROR_CODES.ATENCION_CIUDADANO_SIN_SOPORTE,
          'Atención al Ciudadano es un registro digital continuo y no requiere soporte físico.'
        );
      }

      if (req.user.rol !== ROLES.ADMIN) {
        throw new AppError(
          403,
          ERROR_CODES.ACCESO_RESTRINGIDO_ADMIN,
          'Solo el personal administrativo puede validar la recepción física de carpetas y soportes.'
        );
      }

      if (input.version !== undefined && input.version !== existing.version) {
        throw new AppError(
          409,
          ERROR_CODES.VERSION_CONFLICT,
          'El estado del reporte cambió en otra sesión. Recarga antes de reintentar.'
        );
      }

      const nuevoEstado =
        input.estadoObjetivo ||
        (existing.estado === ESTADOS_REPORTE.PENDIENTE ? ESTADOS_REPORTE.ENTREGADO : ESTADOS_REPORTE.PENDIENTE);

      const recibidoPor = nuevoEstado === ESTADOS_REPORTE.ENTREGADO ? req.user.id : null;

      await client.query(
        `UPDATE reportes
         SET estado = $1::varchar,
             soporte_fisico_fecha = CASE WHEN $1::varchar = 'ENTREGADO' THEN (NOW() AT TIME ZONE 'America/Caracas')::date ELSE NULL END,
             soporte_fisico_recibido_por = $2,
             actualizado_por = $3
         WHERE id = $4`,
        [nuevoEstado, recibidoPor, req.user.id, existing.id]
      );

      const updatedRow = await fetchReporteByIdentifier(client, existing.id);
      const serialized = serializeReporte(updatedRow);

      await registrarAuditoria(client, {
        entidad: 'reportes',
        entidadId: serialized.codigoReporte,
        accion: 'TOGGLE_FISICO',
        usuarioId: req.user.id,
        rolUsuario: req.user.rol,
        estadoAnterior: { estado: existing.estado },
        estadoNuevo: { estado: nuevoEstado, soporteFisicoFecha: serialized.soporteFisicoFecha },
        motivo: input.motivo || null,
        ipOrigen: req.ip
      });

      return { reporte: serialized, nuevoEstado };
    });

    res.json(resultado);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const versionParam = req.query.version !== undefined ? Number(req.query.version) : undefined;

    const eliminado = await withTransaction(async (client) => {
      const existing = await fetchReporteByIdentifier(client, req.params.id);
      if (!existing) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, `Reporte ${req.params.id} no encontrado.`);
      }

      if (versionParam !== undefined && !Number.isNaN(versionParam) && versionParam !== existing.version) {
        throw new AppError(
          409,
          ERROR_CODES.VERSION_CONFLICT,
          'Este reporte fue modificado recientemente. Recarga antes de eliminarlo.'
        );
      }

      const antes = serializeReporte(existing);

      await client.query(
        `UPDATE reportes
         SET deleted_at = NOW(), deleted_by = $1
         WHERE id = $2`,
        [req.user.id, existing.id]
      );

      await registrarAuditoria(client, {
        entidad: 'reportes',
        entidadId: antes.codigoReporte,
        accion: 'DELETE',
        usuarioId: req.user.id,
        rolUsuario: req.user.rol,
        estadoAnterior: antes,
        ipOrigen: req.ip
      });

      return antes;
    });

    res.json({ eliminado });
  } catch (err) {
    next(err);
  }
});

export default router;
