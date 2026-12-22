import express from 'express';
import { query } from '../db/pool.js';
import { requireAuth } from '../middlewares/auth.js';

const router = express.Router();

router.get('/bootstrap', requireAuth, async (req, res, next) => {
  try {
    const [programasRes, actividadesRes, municipiosRes, parroquiasRes, comunasRes, usuariosRes] =
      await Promise.all([
        query(
          `SELECT id, codigo, nombre, descripcion, icono, color, orden
           FROM programas
           WHERE activo = TRUE
           ORDER BY orden ASC, codigo ASC`
        ),
        query(
          `SELECT id, programa_id, codigo, titulo_sidebar, nombre,
                  descripcion_resumida, descripcion_completa, meta_anual_oficial,
                  requiere_soporte_fisico, unidad_medida_meta, esquema_detalles, orden
           FROM actividades
           WHERE activo = TRUE
           ORDER BY orden ASC, codigo ASC`
        ),
        query(
          `SELECT id, nombre, capital
           FROM municipios
           WHERE activo = TRUE
           ORDER BY nombre ASC`
        ),
        query(
          `SELECT id, municipio_id, nombre
           FROM parroquias
           WHERE activo = TRUE
           ORDER BY nombre ASC`
        ),
        query(
          `SELECT id, parroquia_id, nombre
           FROM comunas
           WHERE activo = TRUE
           ORDER BY nombre ASC`
        ),
        query(
          `SELECT id, nombre, rol, cargo, departamento
           FROM usuarios
           WHERE activo = TRUE
           ORDER BY nombre ASC`
        )
      ]);

    const actividadesPorPrograma = new Map();
    for (const act of actividadesRes.rows) {
      if (!actividadesPorPrograma.has(act.programa_id)) {
        actividadesPorPrograma.set(act.programa_id, []);
      }
      actividadesPorPrograma.get(act.programa_id).push({
        id: act.id,
        programaId: act.programa_id,
        codigo: act.codigo,
        tituloSidebar: act.titulo_sidebar,
        nombre: act.nombre,
        descripcionResumida: act.descripcion_resumida,
        descripcionCompleta: act.descripcion_completa,
        metaAnual: act.meta_anual_oficial,
        requiereSoporteFisico: act.requiere_soporte_fisico,
        unidadMedidaMeta: act.unidad_medida_meta,
        esquemaDetalles: act.esquema_detalles
      });
    }

    const programas = programasRes.rows.map((p) => ({
      id: p.id,
      codigo: p.codigo,
      nombre: p.nombre,
      descripcion: p.descripcion,
      icono: p.icono,
      color: p.color,
      actividades: actividadesPorPrograma.get(p.id) || []
    }));

    const comunasPorParroquia = new Map();
    for (const c of comunasRes.rows) {
      if (!comunasPorParroquia.has(c.parroquia_id)) {
        comunasPorParroquia.set(c.parroquia_id, []);
      }
      comunasPorParroquia.get(c.parroquia_id).push({
        id: c.id,
        nombre: c.nombre
      });
    }

    const parroquiasPorMunicipio = new Map();
    for (const parr of parroquiasRes.rows) {
      if (!parroquiasPorMunicipio.has(parr.municipio_id)) {
        parroquiasPorMunicipio.set(parr.municipio_id, []);
      }
      const comunasObj = comunasPorParroquia.get(parr.id) || [];
      parroquiasPorMunicipio.get(parr.municipio_id).push({
        id: parr.id,
        nombre: parr.nombre,
        comunas: comunasObj.map((c) => c.nombre),
        comunasDetalle: comunasObj
      });
    }

    const municipios = municipiosRes.rows.map((m) => ({
      id: m.id,
      nombre: m.nombre,
      capital: m.capital,
      parroquias: parroquiasPorMunicipio.get(m.id) || []
    }));

    res.json({
      programas,
      municipios,
      responsables: usuariosRes.rows.map((u) => u.nombre),
      responsablesDetalle: usuariosRes.rows
    });
  } catch (err) {
    next(err);
  }
});

export default router;
