<template>
  <div class="consolidados-view">
    <!-- Header -->
    <div class="pastel-header page-header p-4 rounded-4 mb-4 border">
      <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
        <div>
          <span class="badge bg-primary-subtle text-primary border border-primary-subtle fw-bold px-3 py-1 rounded-pill fs-8 mb-2">
            Informes y Estadísticas Oficiales
          </span>
          <h2 class="fw-extrabold text-dark mb-1">Consolidados Periódicos de Iremujer</h2>
          <p class="text-secondary mb-0 fs-7">
            Generación de cuadros de mando consolidados para gobernación, despachos y rendición de cuentas institucional.
          </p>
        </div>

        <!-- Botones Imprimir / Exportar Excel / Exportar PDF -->
        <div class="page-header-actions d-print-none">
          <button type="button" class="btn btn-outline-secondary bg-white px-3 py-2 rounded-4 fs-7" @click="imprimirReporte">
            <i class="bi bi-printer"></i> Imprimir
          </button>
          <button type="button" class="btn btn-success-gradient px-3 py-2 rounded-4 fs-7" @click="exportarExcelConsolidado">
            <i class="bi bi-file-earmark-excel-fill"></i> Exportar Excel
          </button>
          <button type="button" class="btn btn-pdf-export px-3 py-2 rounded-4 fs-7" @click="exportarPdf">
            <i class="bi bi-file-earmark-pdf-fill"></i> Exportar PDF
          </button>
        </div>
      </div>
    </div>

    <!-- Barra compacta de resumen y botón para abrir Modal de Filtros -->
    <div class="card card-modern p-3 mb-4 d-print-none">
      <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
        <div class="d-flex flex-wrap align-items-center gap-2">
          <span class="badge bg-primary-subtle text-primary border border-primary-subtle px-3 py-2 fs-8">
            <i class="bi bi-calendar3 me-1"></i> {{ periodoTipoLabel }}: {{ corteEtiquetaTexto }}
          </span>
          <span class="badge bg-light text-dark border px-3 py-2 fs-8">
            <i class="bi bi-geo-alt-fill text-danger me-1"></i> {{ filtroMunicipio || 'Todos los Municipios' }}
          </span>
          <span class="badge bg-success-subtle text-success border border-success-subtle px-3 py-2 fs-8">
            <i class="bi bi-list-check me-1"></i> {{ actividadesSeleccionadas.length }} de {{ totalActividadesGlobal }} actividades
          </span>
        </div>

        <button
          type="button"
          class="btn btn-primary-gradient px-3 py-2 rounded-4 fs-7 align-self-start align-self-md-center"
          @click="modalFiltrosAbierto = true"
        >
          <i class="bi bi-sliders me-1"></i> Filtrar / Elegir Reporte
        </button>
      </div>
    </div>

    <!-- Modal de Filtros y Selección de Actividades -->
    <ConsolidadoFilterModal
      v-if="modalFiltrosAbierto"
      :anio="anioSeleccionado"
      :periodo-tipo="periodoTipo"
      :corte-seleccionado="corteSeleccionado"
      :filtro-municipio="filtroMunicipio"
      :actividades-seleccionadas="actividadesSeleccionadas"
      @close="modalFiltrosAbierto = false"
      @apply="aplicarFiltrosModal"
    />

    <!-- Tabla Consolidada por Programa -->
    <div class="card card-modern overflow-hidden mb-4">
      <div class="p-3 bg-light border-bottom d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2">
        <div>
          <h6 class="fw-bold text-dark mb-0 fs-6">Resumen Consolidado por Programa y Actividad</h6>
          <span class="text-muted fs-8">
            Corte activo: <strong class="text-primary">{{ corteEtiquetaTexto }}</strong>
            <span v-if="filtroMunicipio"> &bull; Municipio: <strong class="text-dark">{{ filtroMunicipio }}</strong></span>
          </span>
        </div>
        <span class="badge bg-primary text-white rounded-pill px-3 py-2 fs-7 align-self-start align-self-sm-center">
          Total Beneficiarias: {{ totalConsolidado }}
        </span>
      </div>

      <div ref="tableScrollRef" class="table-responsive">
        <table class="table-modern" aria-label="Resumen consolidado por programa y actividad">
          <thead>
            <tr>
              <th style="min-width: 200px;">Programa Institucional</th>
              <th style="min-width: 280px;">Actividad Específica</th>
              <th class="text-center">Jornadas</th>
              <th class="text-center">Total Beneficiarias</th>
              <th class="text-center">Físico Entregado</th>
              <th class="text-center">Pendiente</th>
              <th class="text-center">% Cumplimiento</th>
            </tr>
          </thead>
          <tbody>
            <template v-for="prog in programasPagina" :key="prog.id">
              <tr v-for="(act, aIdx) in prog.actividades" :key="act.id">
                <!-- Columna Programa (Rowspan) -->
                <td v-if="aIdx === 0" :rowspan="prog.actividades.length" class="fw-bold bg-white text-dark align-top border-end">
                  <div class="d-flex align-items-center gap-2">
                    <i :class="['bi', prog.icono]" :style="{ color: prog.color }"></i>
                    <span>{{ prog.codigo }}</span>
                  </div>
                  <div class="text-muted fs-8 fw-normal mt-1">{{ prog.nombre }}</div>
                </td>

                <!-- Columna Actividad Específica (Solo Título, limpio sin descripción) -->
                <td class="fs-7 fw-semibold">
                  <router-link
                    :to="`/actividad/${encodeURIComponent(act.codigo)}`"
                    class="text-decoration-none text-dark d-block py-1 text-hover-primary"
                  >
                    {{ act.nombre }}
                  </router-link>
                </td>

                <!-- Jornadas / Conteo -->
                <td class="text-center fs-7">{{ getActStats(act.codigo).jornadas }}</td>

                <!-- Total Beneficiarias -->
                <td class="text-center fw-bold text-primary fs-7">{{ getActStats(act.codigo).beneficiarias }}</td>

                <!-- Físico Entregado -->
                <td class="text-center">
                  <span class="badge bg-success-subtle text-success fs-8">
                    {{ getActStats(act.codigo).entregados }}
                  </span>
                </td>

                <!-- Pendiente -->
                <td class="text-center">
                  <span class="badge bg-warning-subtle text-warning fs-8">
                    {{ getActStats(act.codigo).pendientes }}
                  </span>
                </td>

                <!-- Barra de Cumplimiento -->
                <td class="text-center">
                  <div class="d-flex align-items-center justify-content-center gap-2">
                    <div class="progress flex-grow-1" style="height: 6px; max-width: 80px;">
                      <div
                        class="progress-bar bg-primary"
                        :style="{ width: Math.min(getActStats(act.codigo).porcentaje, 100) + '%' }"
                      ></div>
                    </div>
                    <span class="fs-8 fw-semibold text-muted">
                      {{ getActStats(act.codigo).porcentaje }}%
                    </span>
                  </div>
                </td>
              </tr>
            </template>
          </tbody>
        </table>
      </div>

      <TablePagination
        v-model:pagina-actual="paginaActual"
        :total-paginas="totalPaginas"
        :total-registros="totalRegistros"
        :indice-inicio="indiceInicio"
        :indice-fin="indiceFin"
        etiqueta="actividades"
        aria-label="Navegación de actividades consolidadas"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { useReportesStore } from '@/stores/reportesStore';
import { useTerritorioStore } from '@/stores/territorioStore';
import { useMetasStore } from '@/stores/metasStore';
import { useExport } from '@/composables/useExport';
import { usePagination } from '@/composables/usePagination';
import { reportesService } from '@/services/reportesService';
import { getAnioActual, getMesActualNombre } from '@/utils/constants';
import ConsolidadoFilterModal from '@/components/consolidados/ConsolidadoFilterModal.vue';
import TablePagination from '@/components/common/TablePagination.vue';

const reportesStore = useReportesStore();
const territorioStore = useTerritorioStore();
const metasStore = useMetasStore();
const { exportToCsv, triggerPdfPrint } = useExport();

const anioSeleccionado = ref(getAnioActual());
const periodoTipo = ref('mensual');
const corteSeleccionado = ref(getMesActualNombre());
const filtroMunicipio = ref('');
const modalFiltrosAbierto = ref(false);
const actividadesSeleccionadas = ref(
  territorioStore.programas.flatMap((p) => p.actividades.map((a) => a.codigo))
);
const consolidadoServer = ref(null);

const totalActividadesGlobal = computed(() => {
  return territorioStore.programas.reduce((acc, p) => acc + p.actividades.length, 0);
});

const programasFiltrados = computed(() => {
  const setSel = new Set(actividadesSeleccionadas.value);
  return territorioStore.programas
    .map((prog) => ({
      ...prog,
      actividades: prog.actividades.filter((a) => setSel.has(a.codigo))
    }))
    .filter((prog) => prog.actividades.length > 0);
});

const actividadesPlanas = computed(() => {
  const lista = [];
  for (const prog of programasFiltrados.value) {
    for (const act of prog.actividades) {
      lista.push({ prog, act });
    }
  }
  return lista;
});

const {
  paginaActual,
  totalPaginas,
  totalRegistros,
  indiceInicio,
  indiceFin,
  itemsPaginados
} = usePagination(actividadesPlanas, 10);

const programasPagina = computed(() => {
  const grupos = [];
  for (const item of itemsPaginados.value) {
    const ultimo = grupos[grupos.length - 1];
    if (ultimo && ultimo.id === item.prog.id) {
      ultimo.actividades.push(item.act);
    } else {
      grupos.push({
        ...item.prog,
        actividades: [item.act]
      });
    }
  }
  return grupos;
});

const tableScrollRef = ref(null);
watch(paginaActual, () => {
  if (tableScrollRef.value) {
    tableScrollRef.value.scrollTop = 0;
  }
});

watch(
  () => territorioStore.programas,
  (progs) => {
    if (actividadesSeleccionadas.value.length === 0 && progs.length > 0) {
      actividadesSeleccionadas.value = progs.flatMap((p) => p.actividades.map((a) => a.codigo));
    }
  }
);

const aplicarFiltrosModal = (filtros) => {
  periodoTipo.value = filtros.periodoTipo;
  corteSeleccionado.value = filtros.corteSeleccionado;
  filtroMunicipio.value = filtros.filtroMunicipio;
  actividadesSeleccionadas.value = filtros.actividadesSeleccionadas;
};

const cargarConsolidado = async () => {
  try {
    consolidadoServer.value = await reportesService.getConsolidados({
      anio: anioSeleccionado.value,
      tipo: periodoTipo.value,
      corte: corteSeleccionado.value,
      municipio: filtroMunicipio.value || undefined
    });
  } catch (e) {
    console.warn('[ConsolidadosView] Fallback local:', e.message);
  }
};

onMounted(cargarConsolidado);
watch([anioSeleccionado, periodoTipo, corteSeleccionado, filtroMunicipio, () => reportesStore.reportes.length], cargarConsolidado);

const periodoTipoLabel = computed(() => {
  if (periodoTipo.value === 'mensual') return 'Mes';
  if (periodoTipo.value === 'trimestral') return 'Trimestre I al IV';
  return 'Semestre I o II';
});

const corteEtiquetaTexto = computed(() => {
  if (corteSeleccionado.value === 'TODOS') return `Todo el Año ${anioSeleccionado.value}`;
  if (periodoTipo.value === 'trimestral') {
    const mapaTrimestres = {
      T1: 'Trimestre I (Ene - Mar)',
      T2: 'Trimestre II (Abr - Jun)',
      T3: 'Trimestre III (Jul - Sep)',
      T4: 'Trimestre IV (Oct - Dic)'
    };
    return mapaTrimestres[corteSeleccionado.value] || corteSeleccionado.value;
  }
  if (periodoTipo.value === 'semestral') {
    return corteSeleccionado.value === 'S1' ? 'Semestre I (Ene - Jun)' : 'Semestre II (Jul - Dic)';
  }
  return `Mes de ${corteSeleccionado.value} ${anioSeleccionado.value}`;
});

const cambiarPeriodoTipo = (nuevoTipo) => {
  periodoTipo.value = nuevoTipo;
  if (nuevoTipo === 'mensual') {
    corteSeleccionado.value = getMesActualNombre();
  } else if (nuevoTipo === 'trimestral') {
    corteSeleccionado.value = 'T4';
  } else if (nuevoTipo === 'semestral') {
    corteSeleccionado.value = 'S2';
  }
};

const statsServerMap = computed(() => {
  const map = new Map();
  for (const prog of consolidadoServer.value?.programas || []) {
    for (const act of prog.actividades || []) {
      map.set(act.codigo, act);
    }
  }
  return map;
});

const getActStats = (actCodigo) => {
  const srv = statsServerMap.value.get(actCodigo);
  if (srv) {
    return {
      jornadas: srv.jornadas,
      beneficiarias: srv.beneficiarias,
      entregados: srv.entregados,
      pendientes: srv.pendientes,
      metaPeriodo: srv.metaPeriodo,
      porcentaje: srv.porcentaje
    };
  }

  let reps = reportesStore.reportes.filter((r) => r.actividadCodigo === actCodigo);
  if (filtroMunicipio.value) {
    reps = reps.filter((r) => r.municipio === filtroMunicipio.value);
  }
  if (corteSeleccionado.value !== 'TODOS') {
    reps = reps.filter(
      (r) =>
        r.mes === corteSeleccionado.value ||
        r.trimestre === corteSeleccionado.value ||
        r.semestre === corteSeleccionado.value
    );
  }

  const jornadas = reps.length;
  const beneficiarias = reps.reduce((acc, c) => acc + (Number(c.totalBeneficiarios) || 0), 0);
  const entregados = reps.filter((r) => r.estado === 'ENTREGADO').length;
  const pendientes = reps.filter((r) => r.estado === 'PENDIENTE').length;
  const actObj = territorioStore.getActividadByCodigo(actCodigo);
  const ejecutado = actObj?.unidadMedidaMeta === 'JORNADAS' ? jornadas : beneficiarias;
  const metaPeriodo = metasStore.getMetaPorPeriodo(actCodigo, corteSeleccionado.value) || actObj?.metaAnual || 1;
  const porcentaje = Math.round((ejecutado / (metaPeriodo || 1)) * 100);

  return { jornadas, beneficiarias, entregados, pendientes, metaPeriodo, porcentaje };
};

const totalConsolidado = computed(() => {
  return programasFiltrados.value.reduce(
    (acc, prog) => acc + prog.actividades.reduce((s, a) => s + getActStats(a.codigo).beneficiarias, 0),
    0
  );
});

const imprimirReporte = () => {
  window.print();
};

const exportarExcelConsolidado = () => {
  const headers = [
    'Programa Codigo',
    'Programa Nombre',
    'Actividad Codigo',
    'Actividad Nombre',
    'Jornadas Realizadas',
    'Total Beneficiarias',
    'Entregados Fisico',
    'Pendientes Fisico',
    '% Cumplimiento'
  ];

  const rows = [];
  programasFiltrados.value.forEach((prog) => {
    prog.actividades.forEach((act) => {
      const stats = getActStats(act.codigo);
      rows.push([
        prog.codigo,
        prog.nombre,
        act.codigo,
        act.nombre,
        stats.jornadas,
        stats.beneficiarias,
        stats.entregados,
        stats.pendientes,
        `${stats.porcentaje}%`
      ]);
    });
  });

  exportToCsv({
    filename: `IREMUJER_Consolidado_${corteSeleccionado.value}`,
    headers,
    rows
  });
};

const exportarPdf = () => {
  triggerPdfPrint('Exportación de Consolidado Institucional');
};
</script>
