import express from 'express';
import { query } from '../db/pool.js';
import { requireAuth, requireAdmin } from '../middlewares/auth.js';
import { MESES_ANIO, getCaracasCurrentYearAndMonth } from '../utils/constants.js';

const router = express.Router();

function resolveMesNumsFromCorte(tipo, corte) {
  if (!corte || corte === 'TODOS') {
    return MESES_ANIO.map((m) => m.num);
  }
  if (tipo === 'trimestral' || ['T1', 'T2', 'T3', 'T4'].includes(corte)) {
    return MESES_ANIO.filter((m) => m.trimestre === corte).map((m) => m.num);
  }
  if (tipo === 'semestral' || ['S1', 'S2'].includes(corte)) {
    return MESES_ANIO.filter((m) => m.semestre === corte).map((m) => m.num);
  }
  const mesMatch = MESES_ANIO.find(
    (m) => m.nombre.toLowerCase() === corte.toLowerCase() || m.key.toLowerCase() === corte.toLowerCase()
  );
  return mesMatch ? [mesMatch.num] : MESES_ANIO.map((m) => m.num);
}

router.get('/dashboard-admin', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const { year: curYear, month: curMonth } = getCaracasCurrentYearAndMonth();
    const anio = Number(req.query.anio) || curYear;
    const mesNum = req.query.mes === 'TODOS' ? null : Number(req.query.mes) || curMonth;
    const mesObj = mesNum ? MESES_ANIO.find((m) => m.num === mesNum) : null;

    const [globalRes, progRes, munRes] = await Promise.all([
      query(
        `SELECT
           COALESCE(SUM(total_beneficiarios), 0)::int AS total_beneficiarios,
           COUNT(*)::int AS total_reportes,
           COUNT(*) FILTER (WHERE estado = 'ENTREGADO')::int AS entregados,
           COUNT(*) FILTER (WHERE estado = 'PENDIENTE')::int AS pendientes
         FROM reportes
         WHERE deleted_at IS NULL AND anio_fiscal = $1`,
        [anio]
      ),
      query(
        `WITH rep_act AS (
           SELECT
             r.actividad_id,
             COALESCE(SUM(r.total_beneficiarios), 0)::int AS sum_beneficiarios,
             COUNT(*)::int AS cnt_jornadas
           FROM reportes r
           WHERE r.deleted_at IS NULL
             AND r.anio_fiscal = $1
             AND ($2::smallint IS NULL OR r.mes_num = $2::smallint)
           GROUP BY r.actividad_id
         ),
         meta_act AS (
           SELECT
             mm.actividad_id,
             COALESCE(SUM(mm.meta_vigente), 0)::int AS meta_periodo
           FROM metas_mensuales mm
           WHERE mm.anio_fiscal = $1
             AND ($2::smallint IS NULL OR mm.mes_num = $2::smallint)
           GROUP BY mm.actividad_id
         )
         SELECT
           p.id,
           p.codigo,
           p.nombre,
           p.icono,
           p.color,
           p.orden,
           COALESCE(SUM(
             CASE WHEN a.unidad_medida_meta = 'JORNADAS'
                  THEN COALESCE(ra.cnt_jornadas, 0)
                  ELSE COALESCE(ra.sum_beneficiarios, 0)
             END
           ), 0)::int AS ejecutado,
           COALESCE(SUM(
             COALESCE(ma.meta_periodo,
               CASE WHEN $2::smallint IS NULL THEN a.meta_anual_oficial ELSE GREATEST(1, ROUND(a.meta_anual_oficial / 12.0))::int END
             )
           ), 0)::int AS meta
         FROM programas p
         JOIN actividades a ON a.programa_id = p.id AND a.activo = TRUE
         LEFT JOIN rep_act ra ON ra.actividad_id = a.id
         LEFT JOIN meta_act ma ON ma.actividad_id = a.id
         WHERE p.activo = TRUE
         GROUP BY p.id, p.codigo, p.nombre, p.icono, p.color, p.orden
         ORDER BY p.orden ASC`,
        [anio, mesNum]
      ),
      query(
        `SELECT
           m.id,
           m.nombre,
           m.capital,
           COUNT(r.id)::int AS total_reportes,
           COALESCE(SUM(r.total_beneficiarios), 0)::int AS total_beneficiarios
         FROM municipios m
         LEFT JOIN reportes r ON r.municipio_id = m.id AND r.deleted_at IS NULL AND r.anio_fiscal = $1
         WHERE m.activo = TRUE
         GROUP BY m.id, m.nombre, m.capital
         ORDER BY total_beneficiarios DESC, m.nombre ASC`,
        [anio]
      )
    ]);

    const g = globalRes.rows[0] || {};
    const totalReportes = g.total_reportes || 0;
    const entregados = g.entregados || 0;
    const porcentajeEntregados = totalReportes > 0 ? Math.round((entregados / totalReportes) * 100) : 0;

    const programasConMetas = progRes.rows.map((p) => {
      const porcentaje = p.meta > 0 ? Math.min(Math.round((p.ejecutado / p.meta) * 100), 100) : p.ejecutado > 0 ? 100 : 0;
      const porcentajeReal = p.meta > 0 ? Math.round((p.ejecutado / p.meta) * 100) : p.ejecutado > 0 ? 100 : 0;
      return {
        id: p.id,
        codigo: p.codigo,
        nombre: p.nombre,
        icono: p.icono,
        color: p.color,
        ejecutado: p.ejecutado,
        meta: p.meta,
        porcentaje,
        porcentajeReal
      };
    });

    const territorioStats = munRes.rows.map((m) => ({
      id: m.id,
      nombre: m.nombre,
      capital: m.capital,
      totalReportes: m.total_reportes,
      totalBeneficiarios: m.total_beneficiarios
    }));

    res.json({
      anioFiscal: anio,
      mesNum,
      etiquetaPeriodo: mesObj ? `${mesObj.nombre} ${anio}` : `Año Fiscal ${anio}`,
      adminStats: {
        totalBeneficiarios: g.total_beneficiarios || 0,
        totalReportes,
        entregados,
        pendientes: g.pendientes || 0,
        porcentajeEntregados
      },
      programasConMetas,
      territorioStats
    });
  } catch (err) {
    next(err);
  }
});

router.get('/dashboard-trabajador', requireAuth, async (req, res, next) => {
  try {
    const { year: curYear } = getCaracasCurrentYearAndMonth();
    const anio = req.query.anio === 'TODOS' ? null : Number(req.query.anio) || curYear;

    const [statsRes, pendientesRes] = await Promise.all([
      query(
        `SELECT
           COALESCE(SUM(r.total_beneficiarios), 0)::int AS beneficiarios,
           COUNT(*) FILTER (WHERE r.estado = 'ENTREGADO')::int AS entregados,
           COUNT(*) FILTER (WHERE r.estado = 'PENDIENTE')::int AS pendientes,
           COUNT(*)::int AS total_reportes
         FROM reportes r
         WHERE r.deleted_at IS NULL
           AND ($1::smallint IS NULL OR r.anio_fiscal = $1::smallint)
           AND (
             r.creado_por = $2
             OR EXISTS (
               SELECT 1 FROM reporte_responsables rr
               WHERE rr.reporte_id = r.id AND rr.usuario_id = $2
             )
           )`,
        [anio, req.user.id]
      ),
      query(
        `SELECT
           r.codigo_reporte AS id,
           r.id AS uuid,
           TO_CHAR(r.fecha, 'YYYY-MM-DD') AS fecha,
           a.codigo AS "actividadCodigo",
           m.nombre AS municipio,
           COALESCE(c.nombre, 'Sin Comuna Asignada') AS comuna,
           r.total_beneficiarios AS "totalBeneficiarios",
           r.estado,
           r.version
         FROM reportes r
         JOIN actividades a ON a.id = r.actividad_id
         JOIN municipios m ON m.id = r.municipio_id
         LEFT JOIN comunas c ON c.id = r.comuna_id
         WHERE r.deleted_at IS NULL
           AND r.estado = 'PENDIENTE'
           AND ($1::smallint IS NULL OR r.anio_fiscal = $1::smallint)
           AND (
             r.creado_por = $2
             OR EXISTS (
               SELECT 1 FROM reporte_responsables rr
               WHERE rr.reporte_id = r.id AND rr.usuario_id = $2
             )
           )
         ORDER BY r.fecha DESC, r.created_at DESC`,
        [anio, req.user.id]
      )
    ]);

    const s = statsRes.rows[0] || {};
    res.json({
      anioFiscal: anio,
      misStats: {
        beneficiarios: s.beneficiarios || 0,
        entregados: s.entregados || 0,
        pendientes: s.pendientes || 0,
        totalReportes: s.total_reportes || 0
      },
      pendientes: pendientesRes.rows
    });
  } catch (err) {
    next(err);
  }
});

router.get('/consolidados', requireAuth, requireAdmin, async (req, res, next) => {
  try {
    const { year: curYear } = getCaracasCurrentYearAndMonth();
    const anio = Number(req.query.anio) || curYear;
    const tipo = req.query.tipo || 'mensual';
    const corte = req.query.corte || 'TODOS';
    const municipioId = req.query.municipioId || null;
    const municipioNombre = req.query.municipio || null;

    const mesesFiltro = resolveMesNumsFromCorte(tipo, corte);

    const { rows } = await query(
      `WITH rep_agg AS (
         SELECT
           r.actividad_id,
           COUNT(*)::int AS jornadas,
           COALESCE(SUM(r.total_beneficiarios), 0)::int AS beneficiarias,
           COUNT(*) FILTER (WHERE r.estado = 'ENTREGADO')::int AS entregados,
           COUNT(*) FILTER (WHERE r.estado = 'PENDIENTE')::int AS pendientes
         FROM reportes r
         JOIN municipios m ON m.id = r.municipio_id
         WHERE r.deleted_at IS NULL
           AND r.anio_fiscal = $1
           AND r.mes_num = ANY($2::smallint[])
           AND ($3::varchar IS NULL OR r.municipio_id = $3::varchar)
           AND ($4::varchar IS NULL OR m.nombre = $4::varchar)
         GROUP BY r.actividad_id
       ),
       meta_agg AS (
         SELECT
           mm.actividad_id,
           COALESCE(SUM(mm.meta_vigente), 0)::int AS meta_periodo
         FROM metas_mensuales mm
         WHERE mm.anio_fiscal = $1
           AND mm.mes_num = ANY($2::smallint[])
         GROUP BY mm.actividad_id
       )
       SELECT
         p.id AS programa_id,
         p.codigo AS programa_codigo,
         p.nombre AS programa_nombre,
         p.icono AS programa_icono,
         p.color AS programa_color,
         a.id AS actividad_id,
         a.codigo AS actividad_codigo,
         a.nombre AS actividad_nombre,
         a.unidad_medida_meta,
         a.meta_anual_oficial,
         COALESCE(ra.jornadas, 0)::int AS jornadas,
         COALESCE(ra.beneficiarias, 0)::int AS beneficiarias,
         COALESCE(ra.entregados, 0)::int AS entregados,
         COALESCE(ra.pendientes, 0)::int AS pendientes,
         COALESCE(ma.meta_periodo, 0)::int AS meta_periodo
       FROM programas p
       JOIN actividades a ON a.programa_id = p.id AND a.activo = TRUE
       LEFT JOIN rep_agg ra ON ra.actividad_id = a.id
       LEFT JOIN meta_agg ma ON ma.actividad_id = a.id
       WHERE p.activo = TRUE
       ORDER BY p.orden ASC, a.orden ASC`,
      [anio, mesesFiltro, municipioId, municipioNombre]
    );

    const programasMap = new Map();
    let totalBeneficiariasGlobal = 0;

    for (const row of rows) {
      if (!programasMap.has(row.programa_id)) {
        programasMap.set(row.programa_id, {
          id: row.programa_id,
          codigo: row.programa_codigo,
          nombre: row.programa_nombre,
          icono: row.programa_icono,
          color: row.programa_color,
          actividades: []
        });
      }

      const ejecutadoMeta = row.unidad_medida_meta === 'JORNADAS' ? row.jornadas : row.beneficiarias;
      const metaPeriodo = row.meta_periodo > 0 ? row.meta_periodo : row.meta_anual_oficial;
      const porcentaje = metaPeriodo > 0 ? Math.round((ejecutadoMeta / metaPeriodo) * 100) : ejecutadoMeta > 0 ? 100 : 0;

      totalBeneficiariasGlobal += row.beneficiarias;

      programasMap.get(row.programa_id).actividades.push({
        id: row.actividad_id,
        codigo: row.actividad_codigo,
        nombre: row.actividad_nombre,
        unidadMedidaMeta: row.unidad_medida_meta,
        jornadas: row.jornadas,
        beneficiarias: row.beneficiarias,
        entregados: row.entregados,
        pendientes: row.pendientes,
        metaPeriodo,
        ejecutadoMeta,
        porcentaje
      });
    }

    res.json({
      anioFiscal: anio,
      tipo,
      corte,
      totalConsolidado: totalBeneficiariasGlobal,
      programas: Array.from(programasMap.values())
    });
  } catch (err) {
    next(err);
  }
});

export default router;
