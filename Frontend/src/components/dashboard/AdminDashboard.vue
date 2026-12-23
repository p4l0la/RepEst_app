<template>
  <div class="admin-dashboard">
    <!-- TARJETAS SUPERIORES CON DEGRADADOS AZUL/ÍNDIGO VIBRANTES -->
    <div class="row g-3 mb-4">
      <!-- Totales Generales -->
      <div class="col-sm-6 col-xl-3">
        <div class="kpi-banner-vibrant p-4 rounded-4 text-white h-100 shadow-sm d-flex flex-column justify-content-between">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <span class="fs-8 text-white-50 fw-bold text-uppercase">Beneficiarias Totales</span>
            <div class="vibrant-icon-badge">
              <i class="bi bi-people-fill"></i>
            </div>
          </div>
          <div>
            <h1 class="display-5 fw-extrabold mb-0">{{ adminStats.totalBeneficiarios }}</h1>
            <div class="d-flex align-items-center gap-2 mt-2">
              <span class="badge bg-white text-primary rounded-pill px-2 py-1 fs-8 fw-bold">
                {{ etiquetaPeriodo }}
              </span>
              <span class="fs-8 text-white-50">Lara en Marcha</span>
            </div>
          </div>
        </div>
      </div>

      <div class="col-sm-6 col-xl-3">
        <div class="card card-modern p-4 h-100 d-flex flex-column justify-content-between">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <span class="fs-8 text-secondary fw-bold text-uppercase">Reportes en Sistema</span>
            <div class="kpi-icon-circle bg-primary-subtle text-primary">
              <i class="bi bi-journal-check"></i>
            </div>
          </div>
          <div>
            <h2 class="display-6 fw-extrabold text-dark mb-0">{{ adminStats.totalReportes }}</h2>
            <p class="text-muted fs-8 mt-1 mb-0">En los 5 programas institucionales</p>
          </div>
        </div>
      </div>

      <div class="col-sm-6 col-xl-3">
        <div class="card card-modern p-4 h-100 border-success-subtle d-flex flex-column justify-content-between">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <span class="fs-8 text-success fw-bold text-uppercase">Expedientes en Físico</span>
            <div class="kpi-icon-circle bg-success-subtle text-success">
              <i class="bi bi-folder-check"></i>
            </div>
          </div>
          <div>
            <h2 class="display-6 fw-extrabold text-success mb-0">{{ adminStats.entregados }}</h2>
            <div class="d-flex align-items-center gap-2 mt-1">
              <span class="badge bg-success-subtle text-success rounded-pill px-2 py-0 fs-8">
                {{ adminStats.porcentajeEntregados }}% Auditados
              </span>
            </div>
          </div>
        </div>
      </div>

      <div class="col-sm-6 col-xl-3">
        <div class="card card-modern p-4 h-100 border-warning-subtle d-flex flex-column justify-content-between">
          <div class="d-flex justify-content-between align-items-center mb-3">
            <span class="fs-8 text-warning fw-bold text-uppercase">Pendientes por Carpeta</span>
            <div class="kpi-icon-circle bg-warning-subtle text-warning">
              <i class="bi bi-clock-history"></i>
            </div>
          </div>
          <div>
            <h2 class="display-6 fw-extrabold text-warning mb-0">{{ adminStats.pendientes }}</h2>
            <p class="text-muted fs-8 mt-1 mb-0">Esperando entrega física de promotores</p>
          </div>
        </div>
      </div>
    </div>

    <!-- SECCIÓN MEDIA: EJECUCIÓN DE METAS POR PROGRAMA -->
    <div class="row g-4 mb-4">
      <!-- Gráfica de Ejecución de Metas por Programa -->
      <div class="col-12">
        <div class="card card-modern p-4 h-100">
          <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
            <div>
              <h5 class="fw-bold text-dark mb-1">Ejecución Mensual vs. Metas Institucionales</h5>
              <p class="text-secondary fs-8 mb-0">Cumplimiento físico de beneficiarias por programa activo</p>
            </div>
            <span class="badge bg-light text-dark border px-3 py-1 rounded-pill fs-8 fw-semibold">
              {{ etiquetaPeriodo }}
            </span>
          </div>

          <!-- Barras Visuales de Progreso de Metas por Programa -->
          <div class="d-flex flex-column gap-3">
            <div
              v-for="prog in programasConMetas"
              :key="prog.id"
              class="p-3 rounded-4 bg-light border"
            >
              <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-2">
                <div class="d-flex align-items-center gap-2 min-w-0">
                  <i :class="['bi', prog.icono, 'flex-shrink-0']" :style="{ color: prog.color }"></i>
                  <span class="fw-bold text-dark fs-7">{{ prog.codigo }}: {{ prog.nombre }}</span>
                </div>
                <div class="text-end text-nowrap">
                  <span class="fw-extrabold text-primary fs-6">{{ prog.ejecutado }}</span>
                  <span class="text-muted fs-8"> / {{ prog.meta }} meta</span>
                  <span class="badge ms-2" :class="prog.porcentaje >= 80 ? 'bg-success' : 'bg-primary'">
                    {{ prog.porcentaje }}%
                  </span>
                </div>
              </div>

              <div class="progress rounded-pill" style="height: 10px;">
                <div
                  class="progress-bar rounded-pill"
                  :style="{
                    width: prog.porcentaje + '%',
                    backgroundColor: prog.color
                  }"
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- DESGLOSE TERRITORIAL POR MUNICIPIOS DE LARA -->
    <div class="card card-modern p-4">
      <h5 class="fw-bold text-dark mb-1">Desglose Territorial en el Estado Lara</h5>
      <p class="text-secondary fs-8 mb-3">Distribución de beneficiarias y reportes por municipio</p>

      <div class="row g-3">
        <div
          v-for="mun in territorioStats"
          :key="mun.nombre"
          class="col-sm-6 col-lg-4"
        >
          <div class="p-3 rounded-4 bg-light border h-100 text-center">
            <div class="fw-bold text-dark fs-7 text-truncate">{{ mun.nombre }}</div>
            <div class="display-6 fw-extrabold text-primary my-1">{{ mun.totalBeneficiarios }}</div>
            <div class="text-muted fs-8">{{ mun.totalReportes }} jornadas registradas</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { useReportesStore } from '@/stores/reportesStore';
import { useTerritorioStore } from '@/stores/territorioStore';
import { useMetasStore, getMesActualNombre } from '@/stores/metasStore';
import { reportesService } from '@/services/reportesService';
import { getAnioActual } from '@/utils/constants';

const reportesStore = useReportesStore();
const territorioStore = useTerritorioStore();
const metasStore = useMetasStore();

const dashboardData = ref(null);
const anioActual = getAnioActual();
const mesActualNombre = getMesActualNombre();

const cargarDashboard = async () => {
  try {
    dashboardData.value = await reportesService.getDashboardAdmin({
      anio: metasStore.anioFiscal || anioActual,
      mes: new Date().getMonth() + 1
    });
  } catch (e) {
    console.warn('[AdminDashboard] Usando cálculo reactivo de respaldo:', e.message);
  }
};

onMounted(cargarDashboard);
watch(
  [() => reportesStore.reportes.length, () => metasStore.metas],
  () => {
    cargarDashboard();
  },
  { deep: false }
);

const etiquetaPeriodo = computed(() => {
  return dashboardData.value?.etiquetaPeriodo || `${mesActualNombre} ${anioActual}`;
});

const adminStats = computed(() => {
  if (dashboardData.value?.adminStats) {
    return dashboardData.value.adminStats;
  }
  const reps = reportesStore.reportes;
  const totalBeneficiarios = reps.reduce((acc, c) => acc + (Number(c.totalBeneficiarios) || 0), 0);
  const totalReportes = reps.length;
  const entregados = reps.filter((r) => r.estado === 'ENTREGADO').length;
  const pendientes = reps.filter((r) => r.estado === 'PENDIENTE').length;
  const porcentajeEntregados = totalReportes > 0 ? Math.round((entregados / totalReportes) * 100) : 0;

  return { totalBeneficiarios, totalReportes, entregados, pendientes, porcentajeEntregados };
});

const programasConMetas = computed(() => {
  if (dashboardData.value?.programasConMetas) {
    return dashboardData.value.programasConMetas;
  }
  return territorioStore.programas.map((prog) => {
    let ejecutado = 0;
    let meta = 0;
    prog.actividades.forEach((act) => {
      const repsAct = reportesStore.reportes.filter((r) => r.actividadCodigo === act.codigo);
      const val =
        act.unidadMedidaMeta === 'JORNADAS'
          ? repsAct.length
          : repsAct.reduce((acc, c) => acc + (Number(c.totalBeneficiarios) || 0), 0);
      ejecutado += val;
      meta += metasStore.getMetaMesActual(act.codigo);
    });
    const porcentaje = Math.min(Math.round((ejecutado / (meta || 1)) * 100), 100);
    return { ...prog, ejecutado, meta, porcentaje };
  });
});

const territorioStats = computed(() => {
  if (dashboardData.value?.territorioStats) {
    return dashboardData.value.territorioStats;
  }
  return territorioStore.municipios.map((m) => {
    const reps = reportesStore.reportes.filter((r) => r.municipio === m.nombre);
    const totalBeneficiarios = reps.reduce((acc, c) => acc + (Number(c.totalBeneficiarios) || 0), 0);
    return {
      nombre: m.nombre,
      totalReportes: reps.length,
      totalBeneficiarios
    };
  });
});
</script>
