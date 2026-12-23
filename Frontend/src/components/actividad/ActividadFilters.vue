<template>
  <div class="card card-modern p-3 mb-4 d-print-none">
    <div class="d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-3 mb-3">
      <!-- Pestañas Rápidas con Contador -->
      <div class="filter-pills">
        <button
          type="button"
          class="pill-item"
          :class="{ 'active-pink': reportesStore.filtroEstado === 'TODOS' }"
          @click="reportesStore.setFiltroEstado('TODOS')"
        >
          Todos <span class="badge rounded-pill bg-white text-dark ms-1">{{ kpis.totalReportes }}</span>
        </button>

        <template v-if="!esAtencionCiudadano">
          <button
            type="button"
            class="pill-item"
            :class="{ 'active-warning': reportesStore.filtroEstado === 'PENDIENTE' }"
            @click="reportesStore.setFiltroEstado('PENDIENTE')"
          >
            Pendientes <span class="badge rounded-pill bg-warning text-dark ms-1">{{ kpis.pendientes }}</span>
          </button>
          <button
            type="button"
            class="pill-item"
            :class="{ 'active-success': reportesStore.filtroEstado === 'ENTREGADO' }"
            @click="reportesStore.setFiltroEstado('ENTREGADO')"
          >
            Entregados <span class="badge rounded-pill bg-success text-white ms-1">{{ kpis.entregados }}</span>
          </button>
        </template>

        <span v-else class="d-none d-md-inline-flex align-items-center px-3 py-1 text-muted fs-8">
          <i class="bi bi-info-circle me-1"></i> Todos los registros se consolidan directamente
        </span>
      </div>

      <!-- Buscador de Texto Rápido -->
      <div class="input-group w-100" style="max-width: 320px;">
        <span class="input-group-text bg-white border-end-0 text-muted">
          <i class="bi bi-search"></i>
        </span>
        <input
          v-model="reportesStore.busquedaTexto"
          type="text"
          class="form-control border-start-0 ps-0"
          placeholder="Buscar por responsable, comuna o detalle..."
        />
      </div>
    </div>

    <!-- Filtros Desplegables en Cascada -->
    <div class="row g-2 pt-2 border-top">
      <div class="col-md-3">
        <select v-model="reportesStore.filtroPeriodo" class="form-select form-select-sm">
          <option value="TODOS">Todos los Períodos ({{ reportesStore.filtroAnio }})</option>
          <optgroup label="Por Mes">
            <option v-for="m in MESES_ANIO" :key="m.key" :value="m.nombre">
              Mes: {{ m.nombre }}
            </option>
          </optgroup>
          <optgroup label="Por Trimestre">
            <option value="T1">Trimestre: T1 (Ene-Mar)</option>
            <option value="T2">Trimestre: T2 (Abr-Jun)</option>
            <option value="T3">Trimestre: T3 (Jul-Sep)</option>
            <option value="T4">Trimestre: T4 (Oct-Dic)</option>
          </optgroup>
          <optgroup label="Por Semestre">
            <option value="S1">Semestre: S1 (Ene-Jun)</option>
            <option value="S2">Semestre: S2 (Jul-Dic)</option>
          </optgroup>
        </select>
      </div>

      <div class="col-md-3">
        <select
          v-model="selectedMunicipio"
          class="form-select form-select-sm"
          @change="onMunicipioChange"
        >
          <option value="">Todos los Municipios</option>
          <option v-for="mun in territorioStore.municipios" :key="mun.id" :value="mun.nombre">
            {{ mun.nombre }}
          </option>
        </select>
      </div>

      <div class="col-md-3">
        <select
          v-model="selectedParroquia"
          class="form-select form-select-sm"
          :disabled="!selectedMunicipio"
          @change="onParroquiaChange"
        >
          <option value="">Todas las Parroquias</option>
          <option v-for="parr in parroquiasDisponibles" :key="parr.id" :value="parr.nombre">
            {{ parr.nombre }}
          </option>
        </select>
      </div>

      <div class="col-md-3 d-flex gap-2">
        <select
          v-model="selectedComuna"
          class="form-select form-select-sm"
          :disabled="!selectedParroquia"
          @change="onComunaChange"
        >
          <option value="">Todas las Comunas</option>
          <option v-for="com in comunasDisponibles" :key="com" :value="com">
            {{ com }}
          </option>
        </select>

        <button
          v-if="tieneFiltrosActivos"
          type="button"
          class="btn btn-sm btn-outline-secondary"
          title="Limpiar Filtros"
          @click="limpiarFiltros"
        >
          <i class="bi bi-x-circle"></i>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useReportesStore } from '@/stores/reportesStore';
import { useTerritorioStore } from '@/stores/territorioStore';
import { MESES_ANIO } from '@/utils/constants';

defineProps({
  kpis: {
    type: Object,
    required: true
  },
  esAtencionCiudadano: {
    type: Boolean,
    default: false
  }
});

const reportesStore = useReportesStore();
const territorioStore = useTerritorioStore();

const selectedMunicipio = ref('');
const selectedParroquia = ref('');
const selectedComuna = ref('');

const parroquiasDisponibles = computed(() => {
  return territorioStore.getParroquiasByMunicipio(selectedMunicipio.value);
});

const comunasDisponibles = computed(() => {
  return territorioStore.getComunasByParroquia(selectedMunicipio.value, selectedParroquia.value);
});

const tieneFiltrosActivos = computed(() => {
  return Boolean(selectedMunicipio.value || selectedParroquia.value || selectedComuna.value || reportesStore.busquedaTexto);
});

const onMunicipioChange = () => {
  selectedParroquia.value = '';
  selectedComuna.value = '';
  reportesStore.setFiltrosTerritorio({
    municipio: selectedMunicipio.value,
    parroquia: '',
    comuna: ''
  });
};

const onParroquiaChange = () => {
  selectedComuna.value = '';
  reportesStore.setFiltrosTerritorio({
    municipio: selectedMunicipio.value,
    parroquia: selectedParroquia.value,
    comuna: ''
  });
};

const onComunaChange = () => {
  reportesStore.setFiltrosTerritorio({
    municipio: selectedMunicipio.value,
    parroquia: selectedParroquia.value,
    comuna: selectedComuna.value
  });
};

const limpiarFiltros = () => {
  selectedMunicipio.value = '';
  selectedParroquia.value = '';
  selectedComuna.value = '';
  reportesStore.limpiarFiltros();
};
</script>
