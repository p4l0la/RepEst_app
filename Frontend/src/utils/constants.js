// Constantes del Sistema Estadístico Institucional IREMUJER

export const ROLES = Object.freeze({
  ADMIN: 'Admin',
  TRABAJADOR: 'Trabajador'
});

export const ESTADOS_REPORTE = Object.freeze({
  TODOS: 'TODOS',
  PENDIENTE: 'PENDIENTE',
  ENTREGADO: 'ENTREGADO'
});

export const MESES_ANIO = Object.freeze([
  { key: 'enero', nombre: 'Enero', abrev: 'Ene', trimestre: 'T1', semestre: 'S1', mesNum: 1 },
  { key: 'febrero', nombre: 'Febrero', abrev: 'Feb', trimestre: 'T1', semestre: 'S1', mesNum: 2 },
  { key: 'marzo', nombre: 'Marzo', abrev: 'Mar', trimestre: 'T1', semestre: 'S1', mesNum: 3 },
  { key: 'abril', nombre: 'Abril', abrev: 'Abr', trimestre: 'T2', semestre: 'S1', mesNum: 4 },
  { key: 'mayo', nombre: 'Mayo', abrev: 'May', trimestre: 'T2', semestre: 'S1', mesNum: 5 },
  { key: 'junio', nombre: 'Junio', abrev: 'Jun', trimestre: 'T2', semestre: 'S1', mesNum: 6 },
  { key: 'julio', nombre: 'Julio', abrev: 'Jul', trimestre: 'T3', semestre: 'S2', mesNum: 7 },
  { key: 'agosto', nombre: 'Agosto', abrev: 'Ago', trimestre: 'T3', semestre: 'S2', mesNum: 8 },
  { key: 'septiembre', nombre: 'Septiembre', abrev: 'Sep', trimestre: 'T3', semestre: 'S2', mesNum: 9 },
  { key: 'octubre', nombre: 'Octubre', abrev: 'Oct', trimestre: 'T4', semestre: 'S2', mesNum: 10 },
  { key: 'noviembre', nombre: 'Noviembre', abrev: 'Nov', trimestre: 'T4', semestre: 'S2', mesNum: 11 },
  { key: 'diciembre', nombre: 'Diciembre', abrev: 'Dic', trimestre: 'T4', semestre: 'S2', mesNum: 12 }
]);

export const TRIMESTRES = Object.freeze(['T1', 'T2', 'T3', 'T4']);
export const SEMESTRES = Object.freeze(['S1', 'S2']);

export const STORAGE_KEYS = Object.freeze({
  ACTIVE_USER: 'iremujer_active_user',
  METAS: 'iremujer_metas_mensuales',
  REPORTES: 'iremujer_reportes_cache_v5'
});

export const DEFAULT_PAGE_SIZE = 10;

export const getAnioActual = () => {
  return new Date().getFullYear();
};

export const getMesActualKey = () => {
  const mesIndex = new Date().getMonth();
  return MESES_ANIO[mesIndex]?.key || 'noviembre';
};

export const getMesActualNombre = () => {
  const mesIndex = new Date().getMonth();
  return MESES_ANIO[mesIndex]?.nombre || 'Noviembre';
};
