// Funciones puras de cálculo estadístico e institucional para IREMUJER
import { MESES_ANIO, TRIMESTRES, SEMESTRES, getMesActualKey } from './constants';

/**
 * Genera la distribución equitativa de una meta anual a lo largo de los 12 meses
 * @param {number} metaAnual 
 * @returns {Record<string, number>}
 */
export function generarMetasDefecto(metaAnual = 120) {
  const meta = Math.max(0, Number(metaAnual) || 0);
  const base = Math.floor(meta / 12);
  const residuo = meta % 12;
  const meses = {};
  MESES_ANIO.forEach((m, idx) => {
    meses[m.key] = base + (idx < residuo ? 1 : 0);
  });
  return meses;
}

/**
 * Calcula el porcentaje de avance físico sobre una meta
 * @param {number} ejecutado 
 * @param {number} meta 
 * @returns {number}
 */
export function calculateAvance(ejecutado, meta) {
  const ej = Number(ejecutado) || 0;
  const mt = Number(meta) || 0;
  if (mt <= 0) return ej > 0 ? 100 : 0;
  return Math.round((ej / mt) * 1000) / 10; // 1 decimal de precisión
}

/**
 * Calcula la desviación absoluta y porcentual respecto a la meta
 * @param {number} ejecutado 
 * @param {number} meta 
 * @returns {{ diferencia: number, porcentaje: number, estado: string }}
 */
export function calculateDesviacion(ejecutado, meta) {
  const ej = Number(ejecutado) || 0;
  const mt = Number(meta) || 0;
  const diferencia = ej - mt;
  const porcentaje = calculateAvance(ej, mt);

  let estado = 'en_progreso';
  if (porcentaje >= 100) {
    estado = 'cumplida';
  } else if (porcentaje >= 75) {
    estado = 'satisfactoria';
  } else if (porcentaje >= 40) {
    estado = 'alerta';
  } else {
    estado = 'critica';
  }

  return {
    diferencia,
    porcentaje,
    estado
  };
}

/**
 * Obtiene el total de meta programada para un período (mes, T1-T4, S1-S2, TODOS)
 * @param {Record<string, number>} metasMeses 
 * @param {string} periodo 
 * @returns {number}
 */
export function calculateMetaPeriodo(metasMeses = {}, periodo = 'TODOS') {
  if (!metasMeses || typeof metasMeses !== 'object') return 0;

  if (!periodo || periodo === 'TODOS') {
    const mesKey = getMesActualKey();
    return Number(metasMeses[mesKey]) || 0;
  }

  // Búsqueda por mes específico (nombre o key)
  const mesMatch = MESES_ANIO.find(m => 
    m.nombre.toLowerCase() === periodo.toLowerCase() ||
    m.key.toLowerCase() === periodo.toLowerCase()
  );
  if (mesMatch) {
    return Number(metasMeses[mesMatch.key]) || 0;
  }

  // Trimestres
  if (periodo === 'T1') return (Number(metasMeses.enero) || 0) + (Number(metasMeses.febrero) || 0) + (Number(metasMeses.marzo) || 0);
  if (periodo === 'T2') return (Number(metasMeses.abril) || 0) + (Number(metasMeses.mayo) || 0) + (Number(metasMeses.junio) || 0);
  if (periodo === 'T3') return (Number(metasMeses.julio) || 0) + (Number(metasMeses.agosto) || 0) + (Number(metasMeses.septiembre) || 0);
  if (periodo === 'T4') return (Number(metasMeses.octubre) || 0) + (Number(metasMeses.noviembre) || 0) + (Number(metasMeses.diciembre) || 0);

  // Semestres
  if (periodo === 'S1') {
    return ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio']
      .reduce((sum, k) => sum + (Number(metasMeses[k]) || 0), 0);
  }
  if (periodo === 'S2') {
    return ['julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre']
      .reduce((sum, k) => sum + (Number(metasMeses[k]) || 0), 0);
  }

  // Suma total anual
  return Object.values(metasMeses).reduce((sum, val) => sum + (Number(val) || 0), 0);
}

/**
 * Determina el mes, trimestre y semestre a partir de una fecha ISO o YYYY-MM-DD
 * @param {string|Date} dateInput 
 * @returns {{ mes: string, mesNum: number, trimestre: string, semestre: string }}
 */
export function determinePeriodFromDate(dateInput) {
  let mesIndex;
  if (typeof dateInput === 'string' && /^\d{4}-\d{2}-\d{2}/.test(dateInput)) {
    const [, monthStr] = dateInput.split('T')[0].split('-');
    mesIndex = Number(monthStr) - 1;
  } else {
    const d = dateInput instanceof Date ? dateInput : new Date(dateInput);
    if (isNaN(d.getTime())) {
      return { mes: 'Noviembre', mesNum: 11, trimestre: 'T4', semestre: 'S2' };
    }
    mesIndex = d.getMonth();
  }

  const mesObj = MESES_ANIO[mesIndex];
  if (!mesObj) {
    return { mes: 'Noviembre', mesNum: 11, trimestre: 'T4', semestre: 'S2' };
  }

  return {
    mes: mesObj.nombre,
    mesNum: mesObj.mesNum,
    trimestre: mesObj.trimestre,
    semestre: mesObj.semestre
  };
}

/**
 * Consolida el desempeño estadístico agrupado por programa institucional
 * @param {Array} programas 
 * @param {Array} reportes 
 * @param {Record<string, Record<string, number>>} todasLasMetas 
 * @param {string} periodo 
 * @returns {Array}
 */
export function consolidarPorPrograma(programas = [], reportes = [], todasLasMetas = {}, periodo = 'TODOS') {
  return programas.map(prog => {
    let ejecutadoTotal = 0;
    let metaTotal = 0;
    let reportesCount = 0;
    let entregadosCount = 0;
    let pendientesCount = 0;

    const actividadesResumen = (prog.actividades || []).map(act => {
      // Filtrar reportes de esta actividad que correspondan al período
      const reportesAct = reportes.filter(r => {
        if (r.actividadCodigo !== act.codigo) return false;
        if (!periodo || periodo === 'TODOS') return true;
        return r.mes === periodo || r.trimestre === periodo || r.semestre === periodo;
      });

      const ejecutadoAct = reportesAct.reduce((sum, r) => sum + (Number(r.totalBeneficiarios) || 0), 0);
      const metasActMeses = todasLasMetas[act.codigo] || generarMetasDefecto(act.metaAnual || 120);
      const metaAct = calculateMetaPeriodo(metasActMeses, periodo);

      ejecutadoTotal += ejecutadoAct;
      metaTotal += metaAct;
      reportesCount += reportesAct.length;
      entregadosCount += reportesAct.filter(r => r.estado === 'ENTREGADO').length;
      pendientesCount += reportesAct.filter(r => r.estado === 'PENDIENTE').length;

      return {
        ...act,
        ejecutado: ejecutadoAct,
        meta: metaAct,
        porcentaje: calculateAvance(ejecutadoAct, metaAct)
      };
    });

    return {
      id: prog.id,
      codigo: prog.codigo,
      nombre: prog.nombre,
      color: prog.color,
      icono: prog.icono,
      ejecutado: ejecutadoTotal,
      meta: metaTotal,
      porcentaje: calculateAvance(ejecutadoTotal, metaTotal),
      reportesCount,
      entregadosCount,
      pendientesCount,
      actividades: actividadesResumen
    };
  });
}

/**
 * Consolida el impacto territorial por municipios
 * @param {Array} municipios 
 * @param {Array} reportes 
 * @param {string} periodo 
 * @returns {Array}
 */
export function consolidarPorMunicipio(municipios = [], reportes = [], periodo = 'TODOS') {
  return municipios.map(mun => {
    const reportesMun = reportes.filter(r => {
      if (r.municipio !== mun.nombre) return false;
      if (!periodo || periodo === 'TODOS') return true;
      return r.mes === periodo || r.trimestre === periodo || r.semestre === periodo;
    });

    const totalBeneficiarias = reportesMun.reduce((sum, r) => sum + (Number(r.totalBeneficiarios) || 0), 0);
    const entregados = reportesMun.filter(r => r.estado === 'ENTREGADO').length;
    const pendientes = reportesMun.filter(r => r.estado === 'PENDIENTE').length;

    return {
      nombre: mun.nombre,
      capital: mun.capital,
      totalBeneficiarias,
      totalReportes: reportesMun.length,
      entregados,
      pendientes
    };
  }).sort((a, b) => b.totalBeneficiarias - a.totalBeneficiarias);
}
