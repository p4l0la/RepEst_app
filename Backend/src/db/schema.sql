-- Esquema PostgreSQL 16 para IREMUJER Estadísticas
-- Idempotente y compatible con PostgreSQL local y Neon Serverless

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- =====================================================================
-- 1. USUARIOS Y SESIONES
-- =====================================================================
CREATE TABLE IF NOT EXISTS usuarios (
    id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    cedula              VARCHAR(20) NOT NULL,
    cedula_normalizada  VARCHAR(20) GENERATED ALWAYS AS (
                            UPPER(REGEXP_REPLACE(cedula, '[^A-Za-z0-9]', '', 'g'))
                        ) STORED,
    email               VARCHAR(150) NOT NULL,
    password_hash       TEXT NOT NULL,
    nombre              VARCHAR(150) NOT NULL,
    rol                 VARCHAR(20) NOT NULL CHECK (rol IN ('Admin', 'Trabajador')),
    cargo               VARCHAR(150),
    departamento        VARCHAR(150),
    avatar_url          TEXT,
    activo              BOOLEAN NOT NULL DEFAULT TRUE,
    estado_aprobacion   VARCHAR(20) NOT NULL DEFAULT 'APROBADO'
                        CHECK (estado_aprobacion IN ('PENDIENTE', 'APROBADO', 'RECHAZADO')),
    intentos_fallidos   SMALLINT NOT NULL DEFAULT 0,
    bloqueado_hasta     TIMESTAMPTZ,
    ultimo_acceso       TIMESTAMPTZ,
    created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_usuarios_email UNIQUE (email),
    CONSTRAINT uq_usuarios_cedula_norm UNIQUE (cedula_normalizada)
);

-- Migración idempotente para bases de datos existentes
ALTER TABLE usuarios
  ADD COLUMN IF NOT EXISTS estado_aprobacion VARCHAR(20) NOT NULL DEFAULT 'APROBADO'
  CHECK (estado_aprobacion IN ('PENDIENTE', 'APROBADO', 'RECHAZADO'));

CREATE TABLE IF NOT EXISTS sesiones_refresh (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    usuario_id      UUID NOT NULL REFERENCES usuarios(id) ON DELETE CASCADE,
    token_hash      TEXT NOT NULL UNIQUE,
    user_agent      TEXT,
    ip_origen       TEXT,
    expira_en       TIMESTAMPTZ NOT NULL,
    revocada_en     TIMESTAMPTZ,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =====================================================================
-- 2. TERRITORIO DE LARA (FKs compuestas garantizan cascada válida)
-- =====================================================================
CREATE TABLE IF NOT EXISTS municipios (
    id          VARCHAR(40) PRIMARY KEY,
    nombre      VARCHAR(120) NOT NULL UNIQUE,
    capital     VARCHAR(120),
    activo      BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS parroquias (
    id            VARCHAR(50) PRIMARY KEY,
    municipio_id  VARCHAR(40) NOT NULL REFERENCES municipios(id) ON DELETE RESTRICT,
    nombre        VARCHAR(120) NOT NULL,
    activo        BOOLEAN NOT NULL DEFAULT TRUE,
    CONSTRAINT uq_parroquia_mun_nombre UNIQUE (municipio_id, nombre),
    CONSTRAINT uq_parroquia_id_mun UNIQUE (id, municipio_id)
);

CREATE TABLE IF NOT EXISTS comunas (
    id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    parroquia_id  VARCHAR(50) NOT NULL REFERENCES parroquias(id) ON DELETE RESTRICT,
    nombre        VARCHAR(160) NOT NULL,
    activo        BOOLEAN NOT NULL DEFAULT TRUE,
    CONSTRAINT uq_comuna_parr_nombre UNIQUE (parroquia_id, nombre),
    CONSTRAINT uq_comuna_id_parr UNIQUE (id, parroquia_id)
);

-- =====================================================================
-- 3. CATÁLOGO INSTITUCIONAL
-- =====================================================================
CREATE TABLE IF NOT EXISTS programas (
    id          VARCHAR(20) PRIMARY KEY,
    codigo      VARCHAR(30) NOT NULL UNIQUE,
    nombre      VARCHAR(150) NOT NULL,
    descripcion TEXT,
    icono       VARCHAR(60) NOT NULL,
    color       VARCHAR(20) NOT NULL,
    orden       SMALLINT NOT NULL DEFAULT 1,
    activo      BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE IF NOT EXISTS actividades (
    id                      VARCHAR(20) PRIMARY KEY,
    programa_id             VARCHAR(20) NOT NULL REFERENCES programas(id) ON DELETE RESTRICT,
    codigo                  VARCHAR(80) NOT NULL UNIQUE,
    titulo_sidebar          VARCHAR(80) NOT NULL,
    nombre                  VARCHAR(180) NOT NULL,
    descripcion_resumida    TEXT,
    descripcion_completa    TEXT,
    meta_anual_oficial      INTEGER NOT NULL DEFAULT 120 CHECK (meta_anual_oficial >= 0),
    requiere_soporte_fisico BOOLEAN NOT NULL DEFAULT TRUE,
    unidad_medida_meta      VARCHAR(20) NOT NULL DEFAULT 'BENEFICIARIOS'
                            CHECK (unidad_medida_meta IN ('BENEFICIARIOS', 'JORNADAS')),
    esquema_detalles        JSONB NOT NULL DEFAULT '{}'::jsonb,
    orden                   SMALLINT NOT NULL DEFAULT 1,
    activo                  BOOLEAN NOT NULL DEFAULT TRUE,
    CONSTRAINT uq_actividad_id_prog UNIQUE (id, programa_id)
);

-- =====================================================================
-- 4. METAS MENSUALES E HISTORIAL
-- =====================================================================
CREATE TABLE IF NOT EXISTS metas_mensuales (
    id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    anio_fiscal       SMALLINT NOT NULL CHECK (anio_fiscal BETWEEN 2024 AND 2100),
    actividad_id      VARCHAR(20) NOT NULL REFERENCES actividades(id) ON DELETE RESTRICT,
    mes_num           SMALLINT NOT NULL CHECK (mes_num BETWEEN 1 AND 12),
    meta_programada   INTEGER NOT NULL CHECK (meta_programada >= 0),
    meta_reprogramada INTEGER CHECK (meta_reprogramada IS NULL OR meta_reprogramada >= 0),
    meta_vigente      INTEGER GENERATED ALWAYS AS (
                          COALESCE(meta_reprogramada, meta_programada)
                      ) STORED,
    version           INTEGER NOT NULL DEFAULT 1,
    updated_by        UUID REFERENCES usuarios(id),
    updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CONSTRAINT uq_meta_anio_act_mes UNIQUE (anio_fiscal, actividad_id, mes_num)
);

CREATE TABLE IF NOT EXISTS metas_historial (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    meta_id         UUID NOT NULL REFERENCES metas_mensuales(id) ON DELETE CASCADE,
    anio_fiscal     SMALLINT NOT NULL,
    actividad_id    VARCHAR(20) NOT NULL,
    mes_num         SMALLINT NOT NULL,
    tipo_cambio     VARCHAR(20) NOT NULL CHECK (tipo_cambio IN ('PROGRAMADO', 'REPROGRAMADO', 'RESTABLECIDO')),
    valor_anterior  INTEGER NOT NULL,
    valor_nuevo     INTEGER NOT NULL,
    motivo          TEXT,
    usuario_id      UUID NOT NULL REFERENCES usuarios(id),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- =====================================================================
-- 5. SECUENCIA ATÓMICA POR AÑO FISCAL
-- =====================================================================
CREATE TABLE IF NOT EXISTS reporte_secuencias (
    anio_fiscal   SMALLINT PRIMARY KEY,
    ultimo_numero INTEGER NOT NULL DEFAULT 0
);

CREATE OR REPLACE FUNCTION fn_siguiente_codigo_reporte(p_anio SMALLINT)
RETURNS VARCHAR(20) AS $$
DECLARE
    v_num INTEGER;
BEGIN
    INSERT INTO reporte_secuencias (anio_fiscal, ultimo_numero)
    VALUES (p_anio, 1)
    ON CONFLICT (anio_fiscal)
    DO UPDATE SET ultimo_numero = reporte_secuencias.ultimo_numero + 1
    RETURNING ultimo_numero INTO v_num;

    RETURN 'REP-' || p_anio::TEXT || '-' || LPAD(v_num::TEXT, 3, '0');
END;
$$ LANGUAGE plpgsql;

-- =====================================================================
-- 6. REPORTES ESTADÍSTICOS
-- =====================================================================
CREATE TABLE IF NOT EXISTS reportes (
    id                          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    codigo_reporte              VARCHAR(20) NOT NULL UNIQUE,

    programa_id                 VARCHAR(20) NOT NULL,
    actividad_id                VARCHAR(20) NOT NULL,
    FOREIGN KEY (actividad_id, programa_id) REFERENCES actividades(id, programa_id),

    fecha                       DATE NOT NULL CHECK (fecha >= DATE '2024-01-01'),
    anio_fiscal                 SMALLINT GENERATED ALWAYS AS (EXTRACT(YEAR FROM fecha)::SMALLINT) STORED,
    mes_num                     SMALLINT GENERATED ALWAYS AS (EXTRACT(MONTH FROM fecha)::SMALLINT) STORED,
    mes                         VARCHAR(15) NOT NULL,
    trimestre                   VARCHAR(2)  NOT NULL CHECK (trimestre IN ('T1', 'T2', 'T3', 'T4')),
    semestre                    VARCHAR(2)  NOT NULL CHECK (semestre IN ('S1', 'S2')),

    municipio_id                VARCHAR(40) NOT NULL,
    parroquia_id                VARCHAR(50) NOT NULL,
    comuna_id                   UUID,
    FOREIGN KEY (parroquia_id, municipio_id) REFERENCES parroquias(id, municipio_id),
    FOREIGN KEY (comuna_id, parroquia_id)    REFERENCES comunas(id, parroquia_id),
    direccion_lugar             VARCHAR(300) NOT NULL CHECK (LENGTH(TRIM(direccion_lugar)) >= 3),

    descripcion                 TEXT NOT NULL CHECK (LENGTH(TRIM(descripcion)) >= 3),
    observaciones_campo         TEXT,
    detalles                    JSONB NOT NULL DEFAULT '{}'::jsonb,
    total_beneficiarios         INTEGER NOT NULL CHECK (total_beneficiarios >= 1 AND total_beneficiarios <= 50000),

    estado                      VARCHAR(15) NOT NULL CHECK (estado IN ('PENDIENTE', 'ENTREGADO')),
    requiere_soporte_fisico     BOOLEAN NOT NULL,
    soporte_fisico_fecha        DATE,
    soporte_fisico_recibido_por UUID REFERENCES usuarios(id),

    creado_por                  UUID NOT NULL REFERENCES usuarios(id),
    actualizado_por             UUID REFERENCES usuarios(id),
    version                     INTEGER NOT NULL DEFAULT 1,
    created_at                  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at                  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    deleted_at                  TIMESTAMPTZ,
    deleted_by                  UUID REFERENCES usuarios(id),

    CONSTRAINT chk_estado_soporte_coherente CHECK (
        (requiere_soporte_fisico = FALSE AND estado = 'ENTREGADO' AND soporte_fisico_fecha IS NULL AND soporte_fisico_recibido_por IS NULL)
        OR
        (requiere_soporte_fisico = TRUE AND estado = 'PENDIENTE' AND soporte_fisico_fecha IS NULL AND soporte_fisico_recibido_por IS NULL)
        OR
        (requiere_soporte_fisico = TRUE AND estado = 'ENTREGADO' AND soporte_fisico_fecha IS NOT NULL AND soporte_fisico_recibido_por IS NOT NULL)
    )
);

CREATE TABLE IF NOT EXISTS reporte_responsables (
    id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    reporte_id      UUID NOT NULL REFERENCES reportes(id) ON DELETE CASCADE,
    usuario_id      UUID REFERENCES usuarios(id) ON DELETE RESTRICT,
    nombre_externo  VARCHAR(150),
    es_principal    BOOLEAN NOT NULL DEFAULT FALSE,
    orden           SMALLINT NOT NULL DEFAULT 1,
    CONSTRAINT chk_responsable_valido CHECK (
        usuario_id IS NOT NULL OR (nombre_externo IS NOT NULL AND LENGTH(TRIM(nombre_externo)) >= 3)
    )
);

-- =====================================================================
-- 7. AUDITORÍA INMUTABLE (Append-Only)
-- =====================================================================
CREATE TABLE IF NOT EXISTS auditoria_eventos (
    id              BIGSERIAL PRIMARY KEY,
    entidad         VARCHAR(40) NOT NULL,
    entidad_id      TEXT NOT NULL,
    accion          VARCHAR(30) NOT NULL,
    usuario_id      UUID REFERENCES usuarios(id),
    rol_usuario     VARCHAR(20),
    estado_anterior JSONB,
    estado_nuevo    JSONB,
    motivo          TEXT,
    ip_origen       TEXT,
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Índices
CREATE INDEX IF NOT EXISTS idx_reportes_act_activos ON reportes (actividad_id, fecha DESC) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_reportes_anio_mes ON reportes (anio_fiscal, mes_num, trimestre, semestre) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_reportes_territorio ON reportes (municipio_id, parroquia_id, comuna_id) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_reportes_estado ON reportes (estado) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_reportes_creado_por ON reportes (creado_por) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_rep_resp_usuario ON reporte_responsables (usuario_id, reporte_id);
CREATE INDEX IF NOT EXISTS idx_auditoria_entidad ON auditoria_eventos (entidad, entidad_id, created_at DESC);

-- =====================================================================
-- 8. TRIGGER DE VALIDACIÓN Y DERIVACIÓN EN SERVIDOR
-- =====================================================================
CREATE OR REPLACE FUNCTION fn_reportes_before_write()
RETURNS TRIGGER AS $$
DECLARE
    v_prog_id VARCHAR(20);
    v_req_soporte BOOLEAN;
    v_mes_num SMALLINT;
    v_hoy_caracas DATE := (NOW() AT TIME ZONE 'America/Caracas')::date;
    v_meses TEXT[] := ARRAY[
        'Enero','Febrero','Marzo','Abril','Mayo','Junio',
        'Julio','Agosto','Septiembre','Octubre','Noviembre','Diciembre'
    ];
BEGIN
    IF NEW.fecha > v_hoy_caracas + INTERVAL '1 day' THEN
        RAISE EXCEPTION 'FECHA_FUTURA_NO_PERMITIDA: La fecha % excede la fecha actual (%)', NEW.fecha, v_hoy_caracas;
    END IF;

    SELECT programa_id, requiere_soporte_fisico
      INTO v_prog_id, v_req_soporte
      FROM actividades
     WHERE id = NEW.actividad_id AND activo = TRUE;

    IF NOT FOUND THEN
        RAISE EXCEPTION 'Actividad % inexistente o inactiva', NEW.actividad_id;
    END IF;

    NEW.programa_id := v_prog_id;
    NEW.requiere_soporte_fisico := v_req_soporte;

    v_mes_num := EXTRACT(MONTH FROM NEW.fecha)::SMALLINT;
    NEW.mes := v_meses[v_mes_num];
    NEW.trimestre := CASE
        WHEN v_mes_num <= 3 THEN 'T1'
        WHEN v_mes_num <= 6 THEN 'T2'
        WHEN v_mes_num <= 9 THEN 'T3'
        ELSE 'T4'
    END;
    NEW.semestre := CASE WHEN v_mes_num <= 6 THEN 'S1' ELSE 'S2' END;

    IF NEW.requiere_soporte_fisico = FALSE THEN
        NEW.estado := 'ENTREGADO';
        NEW.soporte_fisico_fecha := NULL;
        NEW.soporte_fisico_recibido_por := NULL;
    ELSE
        IF NEW.estado = 'PENDIENTE' THEN
            NEW.soporte_fisico_fecha := NULL;
            NEW.soporte_fisico_recibido_por := NULL;
        ELSIF NEW.estado = 'ENTREGADO' AND NEW.soporte_fisico_fecha IS NULL THEN
            NEW.soporte_fisico_fecha := v_hoy_caracas;
        END IF;
    END IF;

    IF TG_OP = 'INSERT' THEN
        IF NEW.codigo_reporte IS NULL OR NEW.codigo_reporte = '' THEN
            NEW.codigo_reporte := fn_siguiente_codigo_reporte(EXTRACT(YEAR FROM NEW.fecha)::SMALLINT);
        END IF;
        NEW.version := 1;
    ELSE
        NEW.codigo_reporte := OLD.codigo_reporte;
        NEW.version := OLD.version + 1;
        NEW.updated_at := NOW();
    END IF;

    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_reportes_before_write ON reportes;
CREATE TRIGGER trg_reportes_before_write
BEFORE INSERT OR UPDATE ON reportes
FOR EACH ROW EXECUTE FUNCTION fn_reportes_before_write();
