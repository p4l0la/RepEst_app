import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import bcrypt from 'bcryptjs';
import { env } from '../config/env.js';
import { pool, withTransaction } from './pool.js';
import {
  EVENTO_CONTEO_CODIGOS,
  PROGRAMAS_SEED,
  MUNICIPIOS_LARA_SEED,
  USUARIOS_SEED,
  REPORTES_SEED
} from './seedData.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function distribuirMetaAnual(metaAnual) {
  const total = Math.max(0, Number(metaAnual) || 0);
  const base = Math.floor(total / 12);
  const residuo = total % 12;
  return Array.from({ length: 12 }, (_, idx) => base + (idx < residuo ? 1 : 0));
}

async function ensureDatabaseExists() {
  try {
    await pool.query('SELECT 1');
  } catch (err) {
    if (err?.code !== '3D000') {
      throw err;
    }

    const url = new URL(env.DATABASE_URL);
    const dbName = url.pathname.replace(/^\//, '');
    if (!/^[a-zA-Z0-9_]+$/.test(dbName)) {
      throw new Error(`Nombre de base de datos inválido: ${dbName}`);
    }

    url.pathname = '/postgres';
    const requiresSsl = env.DATABASE_URL.includes('sslmode=require') || env.DATABASE_URL.includes('neon.tech');
    const adminClient = new pg.Client({
      connectionString: url.toString(),
      ssl: requiresSsl ? { rejectUnauthorized: false } : false
    });

    await adminClient.connect();
    try {
      const check = await adminClient.query('SELECT 1 FROM pg_database WHERE datname = $1', [dbName]);
      if (check.rows.length === 0) {
        console.log(`[db:init] Creando base de datos "${dbName}"...`);
        await adminClient.query(`CREATE DATABASE "${dbName}" ENCODING 'UTF8'`);
      }
    } finally {
      await adminClient.end();
    }
  }
}

async function initDb() {
  await ensureDatabaseExists();

  console.log('[db:init] Leyendo schema.sql...');
  const schemaPath = path.join(__dirname, 'schema.sql');
  const schemaSql = await fs.readFile(schemaPath, 'utf8');

  await pool.query(schemaSql);
  console.log('[db:init] Esquema PostgreSQL aplicado correctamente.');

  await withTransaction(async (client) => {
    // 1. Sembrar Usuarios (password por defecto: 123456)
    const passwordHash = await bcrypt.hash('123456', 10);
    const usuarioIdPorEmail = new Map();
    const usuarioIdPorNombre = new Map();

    for (const u of USUARIOS_SEED) {
      const { rows } = await client.query(
        `INSERT INTO usuarios (cedula, email, password_hash, nombre, rol, cargo, departamento, avatar_url)
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
         ON CONFLICT (email) DO UPDATE
           SET nombre = EXCLUDED.nombre,
               rol = EXCLUDED.rol,
               cargo = EXCLUDED.cargo,
               departamento = EXCLUDED.departamento,
               avatar_url = COALESCE(EXCLUDED.avatar_url, usuarios.avatar_url)
         RETURNING id, email, nombre`,
        [u.cedula, u.email, passwordHash, u.nombre, u.rol, u.cargo, u.departamento, u.avatarUrl]
      );
      usuarioIdPorEmail.set(rows[0].email, rows[0].id);
      usuarioIdPorNombre.set(rows[0].nombre.toLowerCase(), rows[0].id);
    }

    // 2. Sembrar Territorio (Municipios -> Parroquias -> Comunas)
    const comunaIdLookup = new Map(); // `${parroquiaId}::${nombre}` => uuid

    for (const mun of MUNICIPIOS_LARA_SEED) {
      await client.query(
        `INSERT INTO municipios (id, nombre, capital)
         VALUES ($1, $2, $3)
         ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre, capital = EXCLUDED.capital`,
        [mun.id, mun.nombre, mun.capital || null]
      );

      for (const parr of mun.parroquias) {
        await client.query(
          `INSERT INTO parroquias (id, municipio_id, nombre)
           VALUES ($1, $2, $3)
           ON CONFLICT (id) DO UPDATE SET nombre = EXCLUDED.nombre, municipio_id = EXCLUDED.municipio_id`,
          [parr.id, mun.id, parr.nombre]
        );

        for (const comNombre of parr.comunas) {
          const { rows } = await client.query(
            `INSERT INTO comunas (parroquia_id, nombre)
             VALUES ($1, $2)
             ON CONFLICT (parroquia_id, nombre) DO UPDATE SET nombre = EXCLUDED.nombre
             RETURNING id`,
            [parr.id, comNombre]
          );
          comunaIdLookup.set(`${parr.id}::${comNombre}`, rows[0].id);
        }
      }
    }

    // 3. Sembrar Programas, Actividades POA 2027 y Metas Mensuales (2027 y 2026)
    const aniosMetas = [2026, 2027];
    const idsActividadesActivas = [];

    for (const prog of PROGRAMAS_SEED) {
      await client.query(
        `INSERT INTO programas (id, codigo, nombre, descripcion, icono, color, orden)
         VALUES ($1, $2, $3, $4, $5, $6, $7)
         ON CONFLICT (id) DO UPDATE
           SET codigo = EXCLUDED.codigo,
               nombre = EXCLUDED.nombre,
               descripcion = EXCLUDED.descripcion,
               icono = EXCLUDED.icono,
               color = EXCLUDED.color,
               orden = EXCLUDED.orden,
               activo = TRUE`,
        [prog.id, prog.codigo, prog.nombre, prog.descripcion, prog.icono, prog.color, prog.orden]
      );

      for (const act of prog.actividades) {
        idsActividadesActivas.push(act.id);
        const unidadMedida = EVENTO_CONTEO_CODIGOS.has(act.codigo) ? 'JORNADAS' : 'BENEFICIARIOS';
        const esquemaDetalles = {
          unidadMedidaTexto: act.unidadMedidaTexto || (unidadMedida === 'JORNADAS' ? 'Jornada' : 'Beneficiaria'),
          responsableUnidad: act.responsableUnidad || '',
          soloAdmin: Boolean(act.soloAdmin),
          tipoRegistro: act.soloAdmin ? 'ADMINISTRATIVO' : 'OPERATIVO'
        };

        await client.query(
          `INSERT INTO actividades (
             id, programa_id, codigo, titulo_sidebar, nombre,
             descripcion_resumida, descripcion_completa, meta_anual_oficial,
             requiere_soporte_fisico, unidad_medida_meta, esquema_detalles, orden, activo
           )
           VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11::jsonb, $12, TRUE)
           ON CONFLICT (id) DO UPDATE
             SET programa_id = EXCLUDED.programa_id,
                 codigo = EXCLUDED.codigo,
                 titulo_sidebar = EXCLUDED.titulo_sidebar,
                 nombre = EXCLUDED.nombre,
                 descripcion_resumida = EXCLUDED.descripcion_resumida,
                 descripcion_completa = EXCLUDED.descripcion_completa,
                 meta_anual_oficial = EXCLUDED.meta_anual_oficial,
                 requiere_soporte_fisico = EXCLUDED.requiere_soporte_fisico,
                 unidad_medida_meta = EXCLUDED.unidad_medida_meta,
                 esquema_detalles = EXCLUDED.esquema_detalles,
                 orden = EXCLUDED.orden,
                 activo = TRUE`,
          [
            act.id,
            prog.id,
            act.codigo,
            act.tituloSidebar,
            act.nombre,
            act.descripcionResumida || null,
            act.descripcionCompleta || null,
            act.metaAnual,
            act.requiereSoporteFisico,
            unidadMedida,
            JSON.stringify(esquemaDetalles),
            act.orden
          ]
        );

        const mesesDistribuidos = distribuirMetaAnual(act.metaAnual);
        for (const anio of aniosMetas) {
          for (let i = 0; i < 12; i++) {
            await client.query(
              `INSERT INTO metas_mensuales (anio_fiscal, actividad_id, mes_num, meta_programada)
               VALUES ($1, $2, $3, $4)
               ON CONFLICT (anio_fiscal, actividad_id, mes_num) DO NOTHING`,
              [anio, act.id, i + 1, mesesDistribuidos[i]]
            );
          }
        }
      }
    }

    // Desactivar actividades antiguas pre-2027 para que no aparezcan en el sistema
    await client.query(
      `UPDATE actividades
       SET activo = FALSE
       WHERE NOT (id = ANY($1::varchar[]))`,
      [idsActividadesActivas]
    );

    // 4. Sembrar Reportes iniciales solo si no existen reportes previos
    const { rows: countRows } = await client.query('SELECT COUNT(*)::int AS total FROM reportes');
    if (countRows[0].total === 0) {
      const adminId = usuarioIdPorEmail.get('admin@iremujer.gob.ve');

      for (const rep of REPORTES_SEED) {
        const creadorId = usuarioIdPorEmail.get(rep.creadoPorEmail) || adminId;
        const recibidoPorId = rep.recibidoPorEmail ? usuarioIdPorEmail.get(rep.recibidoPorEmail) : null;
        const comunaId = rep.comunaNombre ? comunaIdLookup.get(`${rep.parroquiaId}::${rep.comunaNombre}`) || null : null;

        // Obtener programa_id de actividad
        const actProgRes = await client.query('SELECT programa_id FROM actividades WHERE id = $1', [rep.actividadId]);
        const programaId = actProgRes.rows[0].programa_id;

        const { rows: inserted } = await client.query(
          `INSERT INTO reportes (
             codigo_reporte, programa_id, actividad_id, fecha,
             municipio_id, parroquia_id, comuna_id, direccion_lugar,
             descripcion, detalles, total_beneficiarios,
             estado, requiere_soporte_fisico, soporte_fisico_fecha, soporte_fisico_recibido_por,
             creado_por
           )
           VALUES ($1, $2, $3, $4::date, $5, $6, $7, $8, $9, $10::jsonb, $11, $12, TRUE, $13::date, $14, $15)
           RETURNING id`,
          [
            rep.codigoReporte,
            programaId,
            rep.actividadId,
            rep.fecha,
            rep.municipioId,
            rep.parroquiaId,
            comunaId,
            rep.direccionLugar,
            rep.descripcion,
            JSON.stringify(rep.detalles || {}),
            rep.totalBeneficiarios,
            rep.estado,
            rep.soporteFisicoFecha || null,
            recibidoPorId,
            creadorId
          ]
        );

        const reporteId = inserted[0].id;
        for (let idx = 0; idx < rep.responsables.length; idx++) {
          const respNombre = rep.responsables[idx];
          const respUserId = usuarioIdPorNombre.get(respNombre.toLowerCase()) || null;
          await client.query(
            `INSERT INTO reporte_responsables (reporte_id, usuario_id, nombre_externo, es_principal, orden)
             VALUES ($1, $2, $3, $4, $5)`,
            [reporteId, respUserId, respUserId ? null : respNombre, idx === 0, idx + 1]
          );
        }
      }

      // Sincronizar secuencia 2026
      await client.query(
        `INSERT INTO reporte_secuencias (anio_fiscal, ultimo_numero)
         VALUES (2026, $1)
         ON CONFLICT (anio_fiscal) DO UPDATE SET ultimo_numero = GREATEST(reporte_secuencias.ultimo_numero, EXCLUDED.ultimo_numero)`,
        [REPORTES_SEED.length]
      );
      console.log(`[db:init] ${REPORTES_SEED.length} reportes iniciales sembrados.`);
    } else {
      console.log('[db:init] Reportes ya existentes; se omitió el sembrado de ejemplos.');
    }
  });

  console.log('[db:init] Base de datos inicializada con éxito.');
}

initDb()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('[db:init] Error fatal inicializando la base de datos:', err);
    process.exit(1);
  });
