import { apiRequest } from './httpClient';

export const reportesService = {
  async getReportes(params = {}) {
    const search = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined && v !== null && v !== '') {
        search.set(k, String(v));
      }
    }
    if (!search.has('limit')) {
      search.set('limit', '200');
    }
    const qs = search.toString();
    return apiRequest(`/reportes${qs ? `?${qs}` : ''}`);
  },

  async getReporteById(id) {
    const res = await apiRequest(`/reportes/${encodeURIComponent(id)}`);
    return res?.reporte || null;
  },

  async createReporte(nuevoReporte) {
    const res = await apiRequest('/reportes', {
      method: 'POST',
      body: JSON.stringify(nuevoReporte)
    });
    return res.reporte;
  },

  async updateReporte(id, datosActualizados) {
    const res = await apiRequest(`/reportes/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(datosActualizados)
    });
    return res.reporte;
  },

  async deleteReporte(id, version) {
    const qs = version !== undefined ? `?version=${encodeURIComponent(version)}` : '';
    const res = await apiRequest(`/reportes/${encodeURIComponent(id)}${qs}`, {
      method: 'DELETE'
    });
    return res.eliminado;
  },

  async toggleEstadoFisico(id, version, estadoObjetivo = undefined) {
    return apiRequest(`/reportes/${encodeURIComponent(id)}/estado-fisico`, {
      method: 'PATCH',
      body: JSON.stringify({ version, ...(estadoObjetivo ? { estadoObjetivo } : {}) })
    });
  },

  async getDashboardAdmin({ anio, mes } = {}) {
    const search = new URLSearchParams();
    if (anio) search.set('anio', String(anio));
    if (mes !== undefined && mes !== null) search.set('mes', String(mes));
    const qs = search.toString();
    return apiRequest(`/estadisticas/dashboard-admin${qs ? `?${qs}` : ''}`);
  },

  async getDashboardTrabajador({ anio } = {}) {
    const search = new URLSearchParams();
    if (anio) search.set('anio', String(anio));
    const qs = search.toString();
    return apiRequest(`/estadisticas/dashboard-trabajador${qs ? `?${qs}` : ''}`);
  },

  async getConsolidados({ anio, tipo, corte, municipioId, municipio } = {}) {
    const search = new URLSearchParams();
    if (anio) search.set('anio', String(anio));
    if (tipo) search.set('tipo', tipo);
    if (corte) search.set('corte', corte);
    if (municipioId) search.set('municipioId', municipioId);
    if (municipio) search.set('municipio', municipio);
    const qs = search.toString();
    return apiRequest(`/estadisticas/consolidados${qs ? `?${qs}` : ''}`);
  }
};
