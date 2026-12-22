<template>
  <BaseModal
    :title="'Exportar Reporte Institucional'"
    :subtitle="'Filtra los datos para generar el archivo en Excel o el informe en PDF.'"
    :icon="'bi-file-earmark-bar-graph-fill'"
    :badge-text="actividadCodigo"
    badge-variant="primary"
    custom-max-width="600px"
    @close="$emit('close')"
  >
    <!-- CUERPO DE FILTROS -->
    <form @submit.prevent>
      <!-- SECCIÓN 1: FILTRADO POR FECHAS -->
      <div class="p-3 rounded-4 mb-3 bg-light border">
        <div class="d-flex align-items-center justify-content-between mb-2">
          <div class="d-flex align-items-center gap-2">
            <i class="bi bi-calendar3 text-primary"></i>
            <span class="fw-bold text-dark fs-7">Rango de Fechas</span>
          </div>
          <button
            v-if="fechaDesde || fechaHasta"
            type="button"
            class="btn btn-link btn-sm text-decoration-none p-0 fs-8 text-danger"
            @click="limpiarFechas"
          >
            Restablecer fechas
          </button>
        </div>

        <div class="row g-2">
          <div class="col-6">
            <label class="form-label text-muted fs-8 mb-1">Fecha Desde</label>
            <input
              v-model="fechaDesde"
              type="date"
              class="form-control form-control-sm bg-white"
            />
          </div>
          <div class="col-6">
            <label class="form-label text-muted fs-8 mb-1">Fecha Hasta</label>
            <input
              v-model="fechaHasta"
              type="date"
              class="form-control form-control-sm bg-white"
            />
          </div>
        </div>
      </div>

      <!-- SECCIÓN 2: FILTRADO POR MUNICIPIO Y PARROQUIA -->
      <div class="p-3 rounded-4 mb-3 bg-light border">
        <div class="d-flex align-items-center gap-2 mb-2">
          <i class="bi bi-geo-alt-fill text-danger"></i>
          <span class="fw-bold text-dark fs-7">Ubicación Territorial</span>
        </div>

        <div class="row g-2">
          <div class="col-md-6">
            <label class="form-label text-muted fs-8 mb-1">Municipio</label>
            <select
              v-model="municipioSeleccionado"
              class="form-select form-select-sm bg-white"
              @change="onMunicipioChange"
            >
              <option value="">Todos los Municipios (Lara)</option>
              <option v-for="mun in territorioStore.municipios" :key="mun.id" :value="mun.nombre">
                {{ mun.nombre }}
              </option>
            </select>
          </div>

          <div class="col-md-6">
            <label class="form-label text-muted fs-8 mb-1">Parroquia</label>
            <select
              v-model="parroquiaSeleccionada"
              class="form-select form-select-sm bg-white"
              :disabled="!municipioSeleccionado"
            >
              <option value="">Todas las Parroquias</option>
              <option v-for="parr in parroquiasDisponibles" :key="parr.id" :value="parr.nombre">
                {{ parr.nombre }}
              </option>
            </select>
          </div>
        </div>
      </div>

      <!-- SECCIÓN 3: ESTADO FÍSICO (SI APLICA) -->
      <div v-if="!esAtencionCiudadano" class="p-3 rounded-4 mb-3 bg-light border">
        <div class="d-flex align-items-center gap-2 mb-2">
          <i class="bi bi-folder-check text-success"></i>
          <span class="fw-bold text-dark fs-7">Estado del Soporte Físico</span>
        </div>
        <div class="btn-group w-100" role="group">
          <button
            type="button"
            class="btn btn-sm"
            :class="estadoSeleccionado === 'TODOS' ? 'btn-primary text-white' : 'btn-outline-secondary bg-white text-dark'"
            @click="estadoSeleccionado = 'TODOS'"
          >
            Todos
          </button>
          <button
            type="button"
            class="btn btn-sm"
            :class="estadoSeleccionado === 'ENTREGADO' ? 'btn-success text-white' : 'btn-outline-secondary bg-white text-dark'"
            @click="estadoSeleccionado = 'ENTREGADO'"
          >
            <i class="bi bi-check-circle-fill me-1"></i> Entregados
          </button>
          <button
            type="button"
            class="btn btn-sm"
            :class="estadoSeleccionado === 'PENDIENTE' ? 'btn-warning text-dark' : 'btn-outline-secondary bg-white text-dark'"
            @click="estadoSeleccionado = 'PENDIENTE'"
          >
            <i class="bi bi-clock-history me-1"></i> Pendientes
          </button>
        </div>
      </div>

      <!-- RESUMEN PREVIO DE REGISTROS FILTRADOS -->
      <div
        class="p-3 rounded-3 mb-2 d-flex align-items-center justify-content-between border"
        :class="reportesFiltradosExport.length > 0 ? 'bg-primary-subtle border-primary-subtle text-primary' : 'bg-warning-subtle border-warning-subtle text-dark'"
      >
        <div class="d-flex align-items-center gap-2">
          <i :class="reportesFiltradosExport.length > 0 ? 'bi bi-info-circle-fill' : 'bi bi-exclamation-circle-fill'"></i>
          <span class="fs-8 fw-semibold">
            {{ reportesFiltradosExport.length }} reporte(s) encontrado(s) para exportar
          </span>
        </div>
        <span v-if="reportesFiltradosExport.length > 0" class="badge bg-primary text-white rounded-pill px-2 py-1 fs-8">
          {{ totalBeneficiarias }} beneficiarias
        </span>
      </div>
    </form>

    <!-- FOOTER CON BOTONES EXCEL Y PDF -->
    <template #footer>
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 w-100">
        <button
          type="button"
          class="btn btn-secondary-soft px-3 py-2 fs-7"
          @click="$emit('close')"
        >
          Cancelar
        </button>

        <div class="d-flex align-items-center gap-2">
          <button
            type="button"
            class="btn btn-success-gradient d-flex align-items-center gap-2 px-3 py-2 rounded-3 fs-7"
            :disabled="reportesFiltradosExport.length === 0"
            @click="ejecutarExportarExcel"
          >
            <i class="bi bi-file-earmark-excel-fill fs-6"></i>
            <span>Exportar Excel</span>
          </button>

          <button
            type="button"
            class="btn btn-danger-gradient d-flex align-items-center gap-2 px-3 py-2 rounded-3 fs-7"
            :disabled="reportesFiltradosExport.length === 0"
            @click="ejecutarExportarPdf"
          >
            <i class="bi bi-file-earmark-pdf-fill fs-6"></i>
            <span>Exportar PDF</span>
          </button>
        </div>
      </div>
    </template>
  </BaseModal>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useTerritorioStore } from '@/stores/territorioStore';
import { useExport } from '@/composables/useExport';
import BaseModal from '@/components/common/BaseModal.vue';

const props = defineProps({
  actividadCodigo: {
    type: String,
    required: true
  },
  actividadNombre: {
    type: String,
    default: ''
  },
  reportesBase: {
    type: Array,
    required: true
  },
  esAtencionCiudadano: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['close', 'exportar-pdf']);

const territorioStore = useTerritorioStore();
const { exportReportesToCsv } = useExport();

// Filtros del Modal
const fechaDesde = ref('');
const fechaHasta = ref('');
const municipioSeleccionado = ref('');
const parroquiaSeleccionada = ref('');
const estadoSeleccionado = ref('TODOS');

const parroquiasDisponibles = computed(() => {
  if (!municipioSeleccionado.value) return [];
  return territorioStore.getParroquiasByMunicipio(municipioSeleccionado.value);
});

const onMunicipioChange = () => {
  parroquiaSeleccionada.value = '';
};

const limpiarFechas = () => {
  fechaDesde.value = '';
  fechaHasta.value = '';
};

// Filtrado de reportes según los criterios seleccionados
const reportesFiltradosExport = computed(() => {
  return props.reportesBase.filter(r => {
    if (municipioSeleccionado.value && r.municipio !== municipioSeleccionado.value) {
      return false;
    }
    if (parroquiaSeleccionada.value && r.parroquia !== parroquiaSeleccionada.value) {
      return false;
    }
    if (estadoSeleccionado.value !== 'TODOS' && r.estado !== estadoSeleccionado.value) {
      return false;
    }
    if (fechaDesde.value && r.fecha < fechaDesde.value) {
      return false;
    }
    if (fechaHasta.value && r.fecha > fechaHasta.value) {
      return false;
    }
    return true;
  });
});

const totalBeneficiarias = computed(() => {
  return reportesFiltradosExport.value.reduce((acc, c) => acc + (Number(c.totalBeneficiarios) || 0), 0);
});

// Exportación a Excel mediante composable useExport
const ejecutarExportarExcel = () => {
  const success = exportReportesToCsv(reportesFiltradosExport.value, props.actividadCodigo);
  if (success) {
    emit('close');
  }
};

// Exportación a PDF con los datos filtrados
const ejecutarExportarPdf = () => {
  const data = reportesFiltradosExport.value;
  if (data.length === 0) return;

  emit('exportar-pdf', {
    reportesFiltrados: data,
    filtros: {
      fechaDesde: fechaDesde.value,
      fechaHasta: fechaHasta.value,
      municipio: municipioSeleccionado.value || 'Todos los Municipios',
      parroquia: parroquiaSeleccionada.value || 'Todas las Parroquias',
      estado: estadoSeleccionado.value
    }
  });

  emit('close');
};
</script>
