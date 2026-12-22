import { ref, computed } from 'vue';
import { ESTADOS_REPORTE } from '@/utils/constants';

/**
 * Composable para filtrado dinámico de reportes y actividades
 */
export function useFilters() {
  const fechaDesde = ref('');
  const fechaHasta = ref('');
  const municipio = ref('');
  const parroquia = ref('');
  const comuna = ref('');
  const estado = ref(ESTADOS_REPORTE.TODOS);
  const periodo = ref('TODOS');
  const busquedaTexto = ref('');

  const hayFiltrosActivos = computed(() => {
    return Boolean(
      fechaDesde.value ||
      fechaHasta.value ||
      municipio.value ||
      parroquia.value ||
      comuna.value ||
      (estado.value && estado.value !== ESTADOS_REPORTE.TODOS) ||
      (periodo.value && periodo.value !== 'TODOS') ||
      busquedaTexto.value.trim()
    );
  });

  const limpiarFiltros = () => {
    fechaDesde.value = '';
    fechaHasta.value = '';
    municipio.value = '';
    parroquia.value = '';
    comuna.value = '';
    estado.value = ESTADOS_REPORTE.TODOS;
    periodo.value = 'TODOS';
    busquedaTexto.value = '';
  };

  /**
   * Aplica los filtros actuales a un array de reportes
   * @param {Array} reportes 
   * @returns {Array}
   */
  const filtrarReportes = (reportes = []) => {
    return reportes.filter(r => {
      // Filtro Municipio
      if (municipio.value && r.municipio !== municipio.value) return false;

      // Filtro Parroquia
      if (parroquia.value && r.parroquia !== parroquia.value) return false;

      // Filtro Comuna
      if (comuna.value && r.comuna !== comuna.value) return false;

      // Filtro Estado
      if (estado.value !== ESTADOS_REPORTE.TODOS && r.estado !== estado.value) return false;

      // Filtro Período
      if (periodo.value !== 'TODOS') {
        const matchPeriodo = r.mes === periodo.value ||
                             r.trimestre === periodo.value ||
                             r.semestre === periodo.value;
        if (!matchPeriodo) return false;
      }

      // Filtro Rango de Fechas
      if (fechaDesde.value && r.fecha < fechaDesde.value) return false;
      if (fechaHasta.value && r.fecha > fechaHasta.value) return false;

      // Filtro Texto Libre
      if (busquedaTexto.value.trim()) {
        const q = busquedaTexto.value.toLowerCase();
        const match =
          (r.id && r.id.toLowerCase().includes(q)) ||
          (r.responsables && r.responsables.some(resp => resp.toLowerCase().includes(q))) ||
          (r.responsablePrincipal && r.responsablePrincipal.toLowerCase().includes(q)) ||
          (r.municipio && r.municipio.toLowerCase().includes(q)) ||
          (r.parroquia && r.parroquia.toLowerCase().includes(q)) ||
          (r.comuna && r.comuna.toLowerCase().includes(q)) ||
          (r.descripcion && r.descripcion.toLowerCase().includes(q)) ||
          (r.direccionLugar && r.direccionLugar.toLowerCase().includes(q));
        if (!match) return false;
      }

      return true;
    });
  };

  return {
    fechaDesde,
    fechaHasta,
    municipio,
    parroquia,
    comuna,
    estado,
    periodo,
    busquedaTexto,
    hayFiltrosActivos,
    limpiarFiltros,
    filtrarReportes
  };
}
