import express from 'express';
import { z } from 'zod';
import { query, withTransaction } from '../db/pool.js';
import { requireAuth, requireAdmin } from '../middlewares/auth.js';
import { registrarAuditoria } from '../services/auditoriaService.js';
import { AppError, ERROR_CODES } from '../utils/errors.js';
import { MESES_ANIO, getCaracasCurrentYearAndMonth } from '../utils/constants.js';

const router = express.Router();

const mesesObjSchema = z.object(
  Object.fromEntries(
    MESES_ANIO.map((m) => [
      m.key,
      z.coerce.number().int().min(0, `La meta de ${m.nombre} no puede ser negativa.`)
    ])
  )
);

const loteSchema = z.object({
  metas: z.record(mesesObjSchema)
});

function distribuirMetaAnual(metaAnual) {
  const total = Math.max(0, Number(metaAnual) || 0);
  const base = Math.floor(total / 12);
  const residuo = total % 12;
  return Array.from({ length: 12 }, (_, idx) => base + (idx < residuo ? 1 : 0));
}

async function ensureMetasAnio(clientOrPool, anioFiscal) {
  const { rows: acts } = await clientOrPool.query(
    `SELECT id, codigo, meta_anual_oficial FROM actividades WHERE activo = TRUE ORDER BY orden ASC`
  );
  const { rows: existing } = await clientOrPool.query(
    `SELECT mm.id, mm.actividad_id, a.codigo AS actividad_codigo, mm.mes_num,
            mm.meta_programada, mm.meta_reprogramada, mm.meta_vigente, mm.version
     FROM metas_mensuales mm
     JOIN actividades a ON a.id = mm.actividad_id
     WHERE mm.anio_fiscal = $1`,
    [anioFiscal]
  );

  const byKey = new Map(existing.map((r) => [`${r.actividad_id}::${r.mes_num}`, r]));

  for (const act of acts) {
    const dist = distribuirMetaAnual(act.meta_anual_oficial);
    for (let i = 0; i < 12; i++) {
      const mesNum = i + 1;
      if (!byKey.has(`${act.id}::${mesNum}`)) {
        const { rows } = await clientOrPool.query(
          `INSERT INTO metas_mensuales (anio_fiscal, actividad_id, mes_num, meta_programada)
           VALUES ($1, $2, $3, $4)
           ON CONFLICT (anio_fiscal, actividad_id, mes_num) DO UPDATE
             SET meta_programada = metas_mensuales.meta_programada
           RETURNING id, actividad_id, mes_num, meta_programada, meta_reprogramada, meta_vigente, version`,
          [anioFiscal, act.id, mesNum, dist[i]]
        );
        byKey.set(`${act.id}::${mesNum}`, { ...rows[0], actividad_codigo: act.codigo });
      }
    }
  }

  const metasPorCodigo = {};
  for (const act of acts) {
    const obj = {};
    for (const m of MESES_ANIO) {
      const row = byKey.get(`${act.id}::${m.num}`);
      obj[m.key] = row ? row.meta_vigente : 0;
    }
    metasPorCodigo[act.codigo] = obj;
  }

  return metasPorCodigo;
}

router.get('/', requireAuth, async (req, res, next) => {
  try {
    const { year: currentYear } = getCaracasCurrentYearAndMonth();
    const anio = Number(req.query.anio) || currentYear;
    if (anio < 2024 || anio > 2100) {
      throw new AppError(400, ERROR_CODES.VALIDATION_ERROR, 'Año fiscal fuera de rango válido.');
    }

    const metas = await ensureMetasAnio({ query }, anio);
    res.json({ anioFiscal: anio, metas });
  } catch (err) {
    next(err);
  }
});

router.put('/:anio/lote', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const anio = Number(req.params.anio);
    if (!Number.isInteger(anio) || anio < 2024 || anio > 2100) {
      throw new AppError(400, ERROR_CODES.VALIDATION_ERROR, 'Año fiscal inválido.');
    }

    const { metas: payloadMetas } = loteSchema.parse(req.body);

    const guardadas = await withTransaction(async (client) => {
      const { rows: acts } = await client.query(`SELECT id, codigo FROM actividades WHERE activo = TRUE`);
      const actPorCodigo = new Map(acts.map((a) => [a.codigo, a.id]));

      for (const [actCodigo, mesesObj] of Object.entries(payloadMetas)) {
        const actId = actPorCodigo.get(actCodigo);
        if (!actId) continue;

        for (const m of MESES_ANIO) {
          const nuevoValor = Number(mesesObj[m.key] ?? 0);

          const { rows: curRows } = await client.query(
            `SELECT id, meta_vigente, meta_programada
             FROM metas_mensuales
             WHERE anio_fiscal = $1 AND actividad_id = $2 AND mes_num = $3
             FOR UPDATE`,
            [anio, actId, m.num]
          );

          if (curRows.length === 0) {
            const { rows: ins } = await client.query(
              `INSERT INTO metas_mensuales (anio_fiscal, actividad_id, mes_num, meta_programada, updated_by)
               VALUES ($1, $2, $3, $4, $5)
               RETURNING id`,
              [anio, actId, m.num, nuevoValor, req.user.id]
            );
            await client.query(
              `INSERT INTO metas_historial (meta_id, anio_fiscal, actividad_id, mes_num, tipo_cambio, valor_anterior, valor_nuevo, usuario_id)
               VALUES ($1, $2, $3, $4, 'PROGRAMADO', 0, $5, $6)`,
              [ins[0].id, anio, actId, m.num, nuevoValor, req.user.id]
            );
          } else if (curRows[0].meta_vigente !== nuevoValor) {
            await client.query(
              `UPDATE metas_mensuales
               SET meta_reprogramada = $1, version = version + 1, updated_by = $2, updated_at = NOW()
               WHERE id = $3`,
              [nuevoValor, req.user.id, curRows[0].id]
            );
            await client.query(
              `INSERT INTO metas_historial (meta_id, anio_fiscal, actividad_id, mes_num, tipo_cambio, valor_anterior, valor_nuevo, usuario_id)
               VALUES ($1, $2, $3, $4, 'REPROGRAMADO', $5, $6, $7)`,
              [curRows[0].id, anio, actId, m.num, curRows[0].meta_vigente, nuevoValor, req.user.id]
            );
          }
        }
      }

      await registrarAuditoria(client, {
        entidad: 'metas_mensuales',
        entidadId: `ANIO-${anio}`,
        accion: 'UPDATE_LOTE',
        usuarioId: req.user.id,
        rolUsuario: req.user.rol,
        estadoNuevo: { anioFiscal: anio, actividadesActualizadas: Object.keys(payloadMetas).length },
        ipOrigen: req.ip
      });

      return ensureMetasAnio(client, anio);
    });

    res.json({ anioFiscal: anio, metas: guardadas });
  } catch (err) {
    next(err);
  }
});

router.put('/:anio/:actividadCodigo', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const anio = Number(req.params.anio);
    const actividadCodigo = decodeURIComponent(req.params.actividadCodigo);
    if (!Number.isInteger(anio) || anio < 2024 || anio > 2100) {
      throw new AppError(400, ERROR_CODES.VALIDATION_ERROR, 'Año fiscal inválido.');
    }

    const mesesObj = mesesObjSchema.parse(req.body);

    const resultado = await withTransaction(async (client) => {
      const { rows: actRows } = await client.query(
        `SELECT id, codigo FROM actividades WHERE codigo = $1 AND activo = TRUE`,
        [actividadCodigo]
      );
      if (actRows.length === 0) {
        throw new AppError(404, ERROR_CODES.NOT_FOUND, `Actividad ${actividadCodigo} no encontrada.`);
      }
      const actId = actRows[0].id;

      for (const m of MESES_ANIO) {
        const nuevoValor = Number(mesesObj[m.key] ?? 0);
        const { rows: curRows } = await client.query(
          `SELECT id, meta_vigente
           FROM metas_mensuales
           WHERE anio_fiscal = $1 AND actividad_id = $2 AND mes_num = $3
           FOR UPDATE`,
          [anio, actId, m.num]
        );

        if (curRows.length === 0) {
          const { rows: ins } = await client.query(
            `INSERT INTO metas_mensuales (anio_fiscal, actividad_id, mes_num, meta_programada, updated_by)
             VALUES ($1, $2, $3, $4, $5)
             RETURNING id`,
            [anio, actId, m.num, nuevoValor, req.user.id]
          );
          await client.query(
            `INSERT INTO metas_historial (meta_id, anio_fiscal, actividad_id, mes_num, tipo_cambio, valor_anterior, valor_nuevo, usuario_id)
             VALUES ($1, $2, $3, $4, 'PROGRAMADO', 0, $5, $6)`,
            [ins[0].id, anio, actId, m.num, nuevoValor, req.user.id]
          );
        } else if (curRows[0].meta_vigente !== nuevoValor) {
          await client.query(
            `UPDATE metas_mensuales
             SET meta_reprogramada = $1, version = version + 1, updated_by = $2, updated_at = NOW()
             WHERE id = $3`,
            [nuevoValor, req.user.id, curRows[0].id]
          );
          await client.query(
            `INSERT INTO metas_historial (meta_id, anio_fiscal, actividad_id, mes_num, tipo_cambio, valor_anterior, valor_nuevo, usuario_id)
             VALUES ($1, $2, $3, $4, 'REPROGRAMADO', $5, $6, $7)`,
            [curRows[0].id, anio, actId, m.num, curRows[0].meta_vigente, nuevoValor, req.user.id]
          );
        }
      }

      return mesesObj;
    });

    res.json({ anioFiscal: anio, actividadCodigo, meses: resultado });
  } catch (err) {
    next(err);
  }
});

router.post('/:anio/restablecer', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const anio = Number(req.params.anio);
    if (!Number.isInteger(anio) || anio < 2024 || anio > 2100) {
      throw new AppError(400, ERROR_CODES.VALIDATION_ERROR, 'Año fiscal inválido.');
    }

    const restablecidas = await withTransaction(async (client) => {
      const { rows: acts } = await client.query(
        `SELECT id, meta_anual_oficial FROM actividades WHERE activo = TRUE`
      );

      for (const act of acts) {
        const dist = distribuirMetaAnual(act.meta_anual_oficial);
        for (let i = 0; i < 12; i++) {
          const mesNum = i + 1;
          const valorOficial = dist[i];

          const { rows: curRows } = await client.query(
            `SELECT id, meta_vigente
             FROM metas_mensuales
             WHERE anio_fiscal = $1 AND actividad_id = $2 AND mes_num = $3
             FOR UPDATE`,
            [anio, act.id, mesNum]
          );

          if (curRows.length === 0) {
            await client.query(
              `INSERT INTO metas_mensuales (anio_fiscal, actividad_id, mes_num, meta_programada, updated_by)
               VALUES ($1, $2, $3, $4, $5)`,
              [anio, act.id, mesNum, valorOficial, req.user.id]
            );
          } else {
            await client.query(
              `UPDATE metas_mensuales
               SET meta_programada = $1, meta_reprogramada = NULL, version = version + 1, updated_by = $2, updated_at = NOW()
               WHERE id = $3`,
              [valorOficial, req.user.id, curRows[0].id]
            );
            if (curRows[0].meta_vigente !== valorOficial) {
              await client.query(
                `INSERT INTO metas_historial (meta_id, anio_fiscal, actividad_id, mes_num, tipo_cambio, valor_anterior, valor_nuevo, usuario_id)
                 VALUES ($1, $2, $3, $4, 'RESTABLECIDO', $5, $6, $7)`,
                [curRows[0].id, anio, act.id, mesNum, curRows[0].meta_vigente, valorOficial, req.user.id]
              );
            }
          }
        }
      }

      await registrarAuditoria(client, {
        entidad: 'metas_mensuales',
        entidadId: `ANIO-${anio}`,
        accion: 'RESET',
        usuarioId: req.user.id,
        rolUsuario: req.user.rol,
        ipOrigen: req.ip
      });

      return ensureMetasAnio(client, anio);
    });

    res.json({ anioFiscal: anio, metas: restablecidas });
  } catch (err) {
    next(err);
  }
});

export default router;
