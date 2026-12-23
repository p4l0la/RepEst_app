<template>
  <div class="trabajador-dashboard">
    <!-- TARJETAS DE AUTOSERVICIO DEL TRABAJADOR -->
    <div class="row g-3 mb-4">
      <div class="col-sm-6 col-xl-4">
        <div class="card card-modern p-4 h-100">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="fs-8 text-secondary fw-bold text-uppercase">Mis Beneficiarias Atendidas</span>
            <div class="kpi-icon-circle bg-primary-subtle text-primary">
              <i class="bi bi-people"></i>
            </div>
          </div>
          <h2 class="display-6 fw-extrabold text-dark mb-0">{{ misStats.beneficiarios }}</h2>
          <p class="text-muted fs-8 mt-1 mb-0">Total acumulado en tus reportes</p>
        </div>
      </div>

      <div class="col-sm-6 col-xl-4">
        <div class="card card-modern p-4 h-100 border-success-subtle">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="fs-8 text-success fw-bold text-uppercase">Mis Soportes Validados</span>
            <div class="kpi-icon-circle bg-success-subtle text-success">
              <i class="bi bi-patch-check"></i>
            </div>
          </div>
          <h2 class="display-6 fw-extrabold text-success mb-0">{{ misStats.entregados }}</h2>
          <p class="text-muted fs-8 mt-1 mb-0">Carpetas recibidas en la oficina</p>
        </div>
      </div>

      <div class="col-sm-12 col-xl-4">
        <div class="card card-modern p-4 h-100 border-warning-subtle bg-warning bg-opacity-10">
          <div class="d-flex justify-content-between align-items-center mb-2">
            <span class="fs-8 text-warning fw-bold text-uppercase">Papeles que Debes Entregar</span>
            <div class="kpi-icon-circle bg-warning text-white">
              <i class="bi bi-exclamation-diamond-fill"></i>
            </div>
          </div>
          <h2 class="display-6 fw-extrabold text-warning mb-0">{{ misStats.pendientes }}</h2>
          <p class="text-dark fs-8 mt-1 mb-0 fw-semibold">
            ¡Recuerda consignar tus soportes físicos firmados para auditoría!
          </p>
        </div>
      </div>
    </div>

    <!-- LISTA DESTACADA: MIS REPORTES PENDIENTES POR CONSIGNAR -->
    <div class="card card-modern p-4 mb-4">
      <div class="d-flex flex-column flex-sm-row align-items-start align-items-sm-center justify-content-between gap-2 mb-3">
        <div>
          <h5 class="fw-bold text-dark mb-1 d-flex align-items-center gap-2">
            <i class="bi bi-hourglass-top text-warning"></i>
            Tus Reportes Pendientes por Llevar a Oficina
          </h5>
          <p class="text-secondary fs-8 mb-0">
            Estos reportes ya están cargados digitalmente, pero requieren la entrega de la planilla física.
          </p>
        </div>
        <span class="badge bg-warning text-dark px-3 py-2 rounded-pill fw-bold fs-8">
          {{ misReportesPendientes.length }} pendientes
        </span>
      </div>

      <div class="table-responsive">
        <table class="table-modern" style="min-width: 680px;">
          <thead>
            <tr>
              <th># ID</th>
              <th>Fecha</th>
              <th>Actividad</th>
              <th>Territorio</th>
              <th class="text-center">Beneficiarias</th>
              <th>Estado</th>
              <th class="text-end">Acción</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="rep in misReportesPaginados" :key="rep.id">
              <td class="fw-bold text-primary fs-7">{{ rep.id }}</td>
              <td class="fs-7">{{ rep.fecha }}</td>
              <td>
                <span class="badge bg-light text-dark border fw-bold fs-8">{{ rep.actividadCodigo }}</span>
              </td>
              <td class="fs-7">{{ rep.municipio }} &bull; {{ rep.comuna }}</td>
              <td class="text-center fw-bold text-dark">{{ rep.totalBeneficiarios }}</td>
              <td>
                <span class="badge-status badge-status-pending">
                  <i class="bi bi-clock-history"></i> PENDIENTE
                </span>
              </td>
              <td class="text-end">
                <router-link
                  :to="`/actividad/${encodeURIComponent(rep.actividadCodigo)}`"
                  class="btn btn-sm btn-outline-primary rounded-3"
                >
                  Ver en Módulo
                </router-link>
              </td>
            </tr>

            <tr v-if="misReportesPendientes.length === 0">
              <td colspan="7" class="text-center py-4">
                <i class="bi bi-check-circle-fill fs-2 text-success"></i>
                <h6 class="fw-bold text-dark mt-2">¡Excelente! Todo al día</h6>
                <p class="text-muted fs-8 mb-0">No tienes reportes pendientes por consignar soporte físico.</p>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <!-- Paginador cuando hay más de 10 pendientes -->
      <div
        v-if="misReportesPendientes.length > 10"
        class="card-footer bg-white border-top p-3 d-flex flex-column flex-sm-row align-items-center justify-content-between gap-2"
      >
        <div class="text-secondary fs-8">
          Mostrando <span class="fw-bold text-dark">{{ indiceInicio }}-{{ indiceFin }}</span> de <span class="fw-bold text-dark">{{ misReportesPendientes.length }}</span> pendientes
        </div>

        <nav aria-label="Navegación de registros">
          <ul class="pagination pagination-sm mb-0">
            <li class="page-item" :class="{ disabled: paginaActual === 1 }">
              <button
                type="button"
                class="page-link"
                :disabled="paginaActual === 1"
                @click="paginaActual--"
              >
                <i class="bi bi-chevron-left"></i>
              </button>
            </li>
            <li
              v-for="pag in totalPaginas"
              :key="pag"
              class="page-item"
              :class="{ active: paginaActual === pag }"
            >
              <button
                type="button"
                class="page-link fw-semibold"
                @click="paginaActual = pag"
              >
                {{ pag }}
              </button>
            </li>
            <li class="page-item" :class="{ disabled: paginaActual === totalPaginas }">
              <button
                type="button"
                class="page-link"
                :disabled="paginaActual === totalPaginas"
                @click="paginaActual++"
              >
                <i class="bi bi-chevron-right"></i>
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useAuthStore } from '@/stores/authStore';
import { useReportesStore } from '@/stores/reportesStore';

const authStore = useAuthStore();
const reportesStore = useReportesStore();

const paginaActual = ref(1);
const registrosPorPagina = 10;

const misReportes = computed(() => {
  return reportesStore.getReportesPorTrabajador(authStore.userId || authStore.userName);
});

const misStats = computed(() => {
  const reps = misReportes.value;
  const beneficiarios = reps.reduce((acc, c) => acc + (Number(c.totalBeneficiarios) || 0), 0);
  const entregados = reps.filter(r => r.estado === 'ENTREGADO').length;
  const pendientes = reps.filter(r => r.estado === 'PENDIENTE').length;
  return { beneficiarios, entregados, pendientes };
});

const misReportesPendientes = computed(() => {
  return misReportes.value.filter(r => r.estado === 'PENDIENTE');
});

const totalPaginas = computed(() => {
  return Math.ceil(misReportesPendientes.value.length / registrosPorPagina) || 1;
});

const indiceInicio = computed(() => {
  if (misReportesPendientes.value.length === 0) return 0;
  return (paginaActual.value - 1) * registrosPorPagina + 1;
});

const indiceFin = computed(() => {
  return Math.min(paginaActual.value * registrosPorPagina, misReportesPendientes.value.length);
});

const misReportesPaginados = computed(() => {
  if (misReportesPendientes.value.length <= registrosPorPagina) {
    return misReportesPendientes.value;
  }
  const inicio = (paginaActual.value - 1) * registrosPorPagina;
  return misReportesPendientes.value.slice(inicio, inicio + registrosPorPagina);
});
</script>
