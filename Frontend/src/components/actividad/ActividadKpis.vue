<template>
  <div class="kpis-horizontal-grid">
    <!-- KPI 1: Total Ejecutado vs Meta Planificada -->
    <div>
      <div class="card card-modern p-3 h-100 d-flex flex-column justify-content-between">
        <div>
          <div class="d-flex align-items-center justify-content-between mb-2">
            <span class="text-secondary fw-semibold fs-7">{{ kpiCard1Label }}</span>
            <div class="kpi-icon-circle bg-primary-subtle text-primary">
              <i :class="kpiCard1Icon"></i>
            </div>
          </div>
          <div class="d-flex align-items-baseline gap-2 flex-wrap">
            <h2 class="fw-extrabold text-dark mb-0">
              {{ kpiCard1Value }}
              <span class="fs-5 text-secondary fw-semibold">/ {{ metaPlanificada }}</span>
            </h2>
            <span class="text-muted fs-8">{{ kpiCard1Unit }}</span>
          </div>
        </div>

        <div class="mt-2">
          <div class="progress" style="height: 6px;">
            <div
              class="progress-bar"
              :class="porcentajeProgreso >= 100 ? 'bg-success' : 'bg-primary'"
              :style="{ width: Math.min(porcentajeProgreso, 100) + '%' }"
            ></div>
          </div>

          <div class="d-flex align-items-center justify-content-between mt-2 pt-1 border-top" style="font-size: 0.72rem;">
            <span class="text-secondary text-truncate pe-1" :title="`Meta ${textoPeriodoMeta}: ${metaPlanificada}`">
              Meta {{ textoPeriodoMeta }}: <strong class="text-dark">{{ metaPlanificada }}</strong>
            </span>
            <span
              class="badge rounded-pill text-nowrap"
              :class="{
                'bg-success-subtle text-success border border-success-subtle': estadoMeta === 'sobrepaso',
                'bg-success text-white': estadoMeta === 'cumplida',
                'bg-warning-subtle text-dark border border-warning-subtle': estadoMeta === 'falto'
              }"
              :title="tooltipEstadoMeta"
            >
              <i :class="{
                'bi bi-arrow-up-circle-fill me-1': estadoMeta === 'sobrepaso',
                'bi bi-check2-circle me-1': estadoMeta === 'cumplida',
                'bi bi-hourglass-split me-1': estadoMeta === 'falto'
              }"></i>
              {{ textoEstadoMeta }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <!-- KPI 2 -->
    <div>
      <div class="card card-modern p-3 h-100 d-flex flex-column justify-content-between">
        <div>
          <div class="d-flex align-items-center justify-content-between mb-2">
            <span class="text-secondary fw-semibold fs-7">{{ kpiCard2Label }}</span>
            <div class="kpi-icon-circle bg-info-subtle text-info">
              <i :class="kpiCard2Icon"></i>
            </div>
          </div>
          <div class="d-flex align-items-baseline gap-2">
            <h2 class="fw-extrabold text-dark mb-0">{{ kpiCard2Value }}</h2>
            <span class="text-muted fs-8">{{ kpiCard2Unit }}</span>
          </div>
        </div>
        <span class="text-secondary fs-8 mt-2 d-block pt-1 border-top">
          {{ kpiCard2Subtitle }}
        </span>
      </div>
    </div>

    <!-- KPI 3 -->
    <div>
      <div v-if="!esAtencionCiudadano" class="card card-modern p-3 h-100 border-success-subtle d-flex flex-column justify-content-between">
        <div>
          <div class="d-flex align-items-center justify-content-between mb-2">
            <span class="text-success fw-semibold fs-7">Entregados en Físico</span>
            <div class="kpi-icon-circle bg-success-subtle text-success">
              <i class="bi bi-check2-all"></i>
            </div>
          </div>
          <div class="d-flex align-items-baseline gap-2">
            <h2 class="fw-extrabold text-success mb-0">{{ kpis.entregados }}</h2>
            <span class="badge bg-success-subtle text-success fs-8">Validados</span>
          </div>
        </div>
        <span class="text-muted fs-8 mt-2 d-block pt-1 border-top">Soportes archivados en carpeta</span>
      </div>

      <div v-else class="card card-modern p-3 h-100 border-primary-subtle bg-primary bg-opacity-10 d-flex flex-column justify-content-between">
        <div>
          <div class="d-flex align-items-center justify-content-between mb-2">
            <span class="text-primary fw-semibold fs-7">Modalidad Operativa</span>
            <div class="kpi-icon-circle bg-primary text-white">
              <i class="bi bi-hdd-network-fill"></i>
            </div>
          </div>
          <div class="d-flex align-items-baseline gap-2">
            <h3 class="fw-extrabold text-primary mb-0">Continuo Digital</h3>
          </div>
        </div>
        <span class="text-secondary fs-8 mt-2 d-block pt-1 border-top">No requiere archivo en papel</span>
      </div>
    </div>

    <!-- KPI 4 -->
    <div>
      <div v-if="!esAtencionCiudadano" class="card card-modern p-3 h-100 border-warning-subtle d-flex flex-column justify-content-between">
        <div>
          <div class="d-flex align-items-center justify-content-between mb-2">
            <span class="text-warning fw-semibold fs-7">Pendientes por Papel</span>
            <div class="kpi-icon-circle bg-warning-subtle text-warning">
              <i class="bi bi-hourglass-split"></i>
            </div>
          </div>
          <div class="d-flex align-items-baseline gap-2">
            <h2 class="fw-extrabold text-warning mb-0">{{ kpis.pendientes }}</h2>
            <span class="badge bg-warning-subtle text-warning fs-8">Por consignar</span>
          </div>
        </div>
        <span class="text-muted fs-8 mt-2 d-block pt-1 border-top">Falta entrega física a oficina</span>
      </div>

      <div v-else class="card card-modern p-3 h-100 d-flex flex-column justify-content-between">
        <div>
          <div class="d-flex align-items-center justify-content-between mb-2">
            <span class="text-secondary fw-semibold fs-7">Promedio de Atención</span>
            <div class="kpi-icon-circle bg-light text-dark">
              <i class="bi bi-calculator"></i>
            </div>
          </div>
          <div class="d-flex align-items-baseline gap-2">
            <h2 class="fw-extrabold text-dark mb-0">
              {{ kpis.totalReportes > 0 ? Math.round(kpis.totalBeneficiarios / kpis.totalReportes) : 0 }}
            </h2>
            <span class="text-muted fs-8">ciudadanos/jornada</span>
          </div>
        </div>
        <span class="text-muted fs-8 mt-2 d-block pt-1 border-top">Rendimiento por reporte cargado</span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useMetasStore, getMesActualNombre } from '@/stores/metasStore';
import { useReportesStore } from '@/stores/reportesStore';

const props = defineProps({
  kpis: {
    type: Object,
    required: true
  },
  actividad: {
    type: Object,
    default: null
  },
  esAtencionCiudadano: {
    type: Boolean,
    default: false
  }
});

const metasStore = useMetasStore();
const reportesStore = useReportesStore();

const codigo = computed(() => props.actividad?.codigo || '');

const isComiteMujeres = computed(() => codigo.value.includes('03-COMITÉ'));
const isEncuentrosFerias = computed(() => codigo.value.includes('03-ENCUENTROS'));
const isMujerCaptada = computed(() => codigo.value.includes('01-MUJER CAPTADA'));
const isJornadasSalud = computed(() => codigo.value.includes('02-JORNADAS'));
const isPrevencionEmbarazo = computed(() => codigo.value.includes('07-PREVENCIÓN'));
const isFormacionP05 = computed(() => codigo.value.includes('03-FORMACIÓN'));

// Actividades donde Card 1 es conteo total de reportes (encuentro, jornada o taller) y Card 2 es suma de beneficiarios
const isEventoConteoActividad = computed(() => {
  return isEncuentrosFerias.value || isJornadasSalud.value || isPrevencionEmbarazo.value || isFormacionP05.value;
});

const kpiCard1Value = computed(() => {
  if (isEventoConteoActividad.value) {
    return props.kpis.totalReportes;
  }
  return props.kpis.totalBeneficiarios;
});

const kpiCard1Label = computed(() => {
  if (isComiteMujeres.value) return 'Mujeres Atendidas';
  if (props.esAtencionCiudadano) return 'Total Ciudadanos Atendidos';
  return 'Total Ejecutado';
});

const kpiCard1Unit = computed(() => {
  if (isEncuentrosFerias.value) {
    return props.kpis.totalReportes === 1 ? 'encuentro' : 'encuentros';
  }
  if (isJornadasSalud.value) {
    return props.kpis.totalReportes === 1 ? 'jornada' : 'jornadas';
  }
  if (isPrevencionEmbarazo.value || isFormacionP05.value) {
    return props.kpis.totalReportes === 1 ? 'taller' : 'talleres';
  }
  if (isComiteMujeres.value) return 'mujeres atendidas';
  if (isMujerCaptada.value) return 'mujeres captadas';
  if (props.esAtencionCiudadano) return 'ciudadanos';
  return 'beneficiarias';
});

const kpiCard1Icon = computed(() => {
  if (isEventoConteoActividad.value) return 'bi bi-calendar-check-fill';
  return 'bi bi-people-fill';
});

const kpiCard2Value = computed(() => {
  if (isEventoConteoActividad.value) {
    return props.kpis.totalBeneficiarios;
  }
  return props.kpis.totalReportes;
});

const kpiCard2Label = computed(() => {
  if (isEventoConteoActividad.value) {
    return 'Personas Beneficiadas';
  }
  if (isComiteMujeres.value) return 'Comités Conformados';
  if (isMujerCaptada.value) return 'Talleres Registrados';
  return 'Reportes Registrados';
});

const kpiCard2Unit = computed(() => {
  if (isEventoConteoActividad.value) {
    return 'personas';
  }
  if (isComiteMujeres.value) return 'comités';
  if (isMujerCaptada.value) return 'talleres';
  return 'jornadas';
});

const kpiCard2Subtitle = computed(() => {
  if (isEventoConteoActividad.value) {
    return 'Suma total acumulada de lo ejecutado';
  }
  if (isComiteMujeres.value) return 'Estructuras populares constituidas';
  if (isMujerCaptada.value) return 'Talleres formativos en sistema';
  return 'Registros acumulados en sistema';
});

const kpiCard2Icon = computed(() => {
  if (isEventoConteoActividad.value) return 'bi bi-people-fill';
  if (isComiteMujeres.value) return 'bi bi-award-fill';
  if (isMujerCaptada.value) return 'bi bi-easel2-fill';
  return 'bi bi-journal-text';
});

// Lógica de Meta Planificada vs Ejecutado (Progreso, cuánto falta o si sobrepasó)
const metaPlanificada = computed(() => {
  return metasStore.getMetaPorPeriodo(codigo.value, reportesStore.filtroPeriodo);
});

const porcentajeProgreso = computed(() => {
  if (metaPlanificada.value <= 0) return 100;
  return Math.round((kpiCard1Value.value / metaPlanificada.value) * 100);
});

const diferenciaMeta = computed(() => {
  return kpiCard1Value.value - metaPlanificada.value;
});

const estadoMeta = computed(() => {
  if (diferenciaMeta.value > 0) return 'sobrepaso';
  if (diferenciaMeta.value === 0) return 'cumplida';
  return 'falto';
});

const textoPeriodoMeta = computed(() => {
  const p = reportesStore.filtroPeriodo;
  if (!p || p === 'TODOS') return getMesActualNombre();
  if (p === 'T1' || p === 'T2' || p === 'T3' || p === 'T4') return `(${p})`;
  if (p === 'S1' || p === 'S2') return `(${p})`;
  return `(${p})`;
});

const textoEstadoMeta = computed(() => {
  if (estadoMeta.value === 'sobrepaso') {
    return `Sobrepasó por +${diferenciaMeta.value} (${porcentajeProgreso.value}%)`;
  }
  if (estadoMeta.value === 'cumplida') {
    return `Cumplida (100%)`;
  }
  return `Faltan ${Math.abs(diferenciaMeta.value)} (${porcentajeProgreso.value}%)`;
});

const tooltipEstadoMeta = computed(() => {
  if (estadoMeta.value === 'sobrepaso') {
    return `¡Se sobrepasó la meta planificada por +${diferenciaMeta.value}! (${porcentajeProgreso.value}% ejecutado)`;
  }
  if (estadoMeta.value === 'cumplida') {
    return `¡Meta alcanzada exactamente al 100%!`;
  }
  return `Faltan ${Math.abs(diferenciaMeta.value)} para alcanzar la meta de ${metaPlanificada.value} (${porcentajeProgreso.value}% ejecutado)`;
});
</script>
