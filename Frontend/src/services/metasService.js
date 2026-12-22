import { PROGRAMAS } from './mockData';
import { getAnioActual } from '../utils/constants';
import { generarMetasDefecto } from '../utils/calculations';
import { apiRequest } from './httpClient';

function buildDefaultMetas() {
  const inicial = {};
  PROGRAMAS.forEach((prog) => {
    prog.actividades.forEach((act) => {
      inicial[act.codigo] = generarMetasDefecto(act.metaAnual || 120);
    });
  });
  return inicial;
}

export const metasService = {
  getInitialMetas() {
    return buildDefaultMetas();
  },

  async getMetas(anio = getAnioActual()) {
    return apiRequest(`/metas?anio=${encodeURIComponent(anio)}`);
  },

  async saveMetasActividad(actividadCodigo, nuevosMeses, anio = getAnioActual()) {
    const res = await apiRequest(`/metas/${encodeURIComponent(anio)}/${encodeURIComponent(actividadCodigo)}`, {
      method: 'PUT',
      body: JSON.stringify(nuevosMeses)
    });
    return res.meses;
  },

  async saveAllMetas(todasLasMetas, anio = getAnioActual()) {
    const res = await apiRequest(`/metas/${encodeURIComponent(anio)}/lote`, {
      method: 'PUT',
      body: JSON.stringify({ metas: todasLasMetas })
    });
    return res.metas;
  },

  async distribuirEquitativamente(actividadCodigo, totalAnual, anio = getAnioActual()) {
    const nuevas = generarMetasDefecto(Number(totalAnual) || 0);
    return this.saveMetasActividad(actividadCodigo, nuevas, anio);
  },

  async resetMetas(anio = getAnioActual()) {
    const res = await apiRequest(`/metas/${encodeURIComponent(anio)}/restablecer`, {
      method: 'POST'
    });
    return res.metas;
  }
};
