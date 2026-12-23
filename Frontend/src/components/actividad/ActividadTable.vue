<template>
  <div class="card card-modern overflow-hidden">
    <div class="table-responsive">
      <table class="table-modern">
        <thead>
          <tr>
            <th># ID</th>
            <th>Fecha</th>
            <th>Responsable(s)</th>
            <th>Territorio (Municipio • Parroquia • Comuna)</th>
            <th>Detalles Específicos</th>
            <th class="text-center">Total</th>
            <th>{{ esAtencionCiudadano ? 'Modalidad' : 'Estado Físico' }}</th>
            <th class="text-end pe-3 d-print-none">Acciones</th>
          </tr>
        </thead>
        <tbody v-if="reportes.length > 0">
          <tr v-for="rep in itemsPaginados" :key="rep.id">
            <!-- # ID -->
            <td class="fw-bold text-primary fs-7">
              {{ rep.id }}
            </td>

            <!-- Fecha -->
            <td>
              <div class="fw-semibold text-dark fs-7">{{ formatDate(rep.fecha) }}</div>
              <div class="text-muted fs-8">{{ rep.mes }} - {{ rep.trimestre }}</div>
            </td>

            <!-- Responsables -->
            <td>
              <div class="fw-semibold text-dark fs-7">
                {{ rep.responsablePrincipal || rep.responsables?.[0] || 'Sin asignar' }}
              </div>
              <div v-if="rep.responsables && rep.responsables.length > 1" class="text-muted fs-8">
                +{{ rep.responsables.length - 1 }} colaborador(es)
              </div>
            </td>

            <!-- Territorio y Ubicación -->
            <td>
              <div class="fw-semibold text-dark fs-7">{{ rep.municipio }}</div>
              <div class="text-secondary fs-8">
                {{ rep.parroquia }}
                <span v-if="rep.comuna && rep.comuna !== 'Sin Comuna Asignada'"> &bull; <span class="text-primary">{{ rep.comuna }}</span></span>
              </div>
              <div v-if="rep.direccionLugar" class="text-dark fs-8 mt-1 d-flex align-items-center gap-1 text-truncate" style="max-width: 220px;" :title="rep.direccionLugar">
                <i class="bi bi-geo-alt text-danger"></i>
                <span class="text-truncate">{{ rep.direccionLugar }}</span>
              </div>
            </td>

            <!-- Detalles Específicos -->
            <td style="max-width: 260px;">
              <div class="text-truncate fs-7 text-dark fw-medium" :title="getDetalleTexto(rep)">
                {{ getDetalleTexto(rep) }}
              </div>
            </td>

            <!-- Total Beneficiarios -->
            <td class="text-center">
              <span class="badge bg-primary-subtle text-primary border border-primary-subtle fw-bold px-3 py-2 rounded-pill fs-7">
                {{ rep.totalBeneficiarios }}
              </span>
            </td>

            <!-- Estado / Modalidad -->
            <td>
              <div v-if="esAtencionCiudadano">
                <span class="badge bg-primary-subtle text-primary border rounded-pill px-3 py-1 fs-8">
                  <i class="bi bi-check-circle-fill text-success me-1"></i> Digital Directo
                </span>
              </div>
              <div v-else>
                <span
                  class="badge-status"
                  :class="[
                    rep.estado === 'ENTREGADO' ? 'badge-status-delivered' : 'badge-status-pending',
                    authStore.isAdmin ? 'clickable' : ''
                  ]"
                  :title="authStore.isAdmin ? 'Haz clic para alternar estado físico' : 'Solo Admin puede validar entrega física'"
                  @click="$emit('toggle-estado', rep)"
                >
                  <i :class="rep.estado === 'ENTREGADO' ? 'bi bi-check-circle-fill' : 'bi bi-clock-history'"></i>
                  {{ rep.estado }}
                  <i v-if="authStore.isAdmin" class="bi bi-arrow-repeat opacity-75 ms-1" style="font-size: 0.7rem;"></i>
                </span>
                <div v-if="rep.estado === 'ENTREGADO' && rep.soporteFisicoFecha" class="text-muted fs-8 mt-1" style="font-size: 0.68rem;">
                  Recibido: {{ rep.soporteFisicoFecha }}
                </div>
              </div>
            </td>

            <!-- Acciones -->
            <td class="text-end pe-3 d-print-none">
              <div class="d-inline-flex align-items-center gap-1">
                <button
                  type="button"
                  class="btn btn-sm btn-light border rounded-3 text-primary"
                  title="Ver Información del Reporte"
                  aria-label="Ver Información del Reporte"
                  @click="$emit('ver', rep)"
                >
                  <i class="bi bi-eye"></i>
                </button>
                <button
                  v-if="puedeEditarReporte(rep)"
                  type="button"
                  class="btn btn-sm btn-light border rounded-3 text-secondary"
                  title="Editar Reporte"
                  aria-label="Editar Reporte"
                  @click="$emit('editar', rep)"
                >
                  <i class="bi bi-pencil"></i>
                </button>
                <button
                  v-if="authStore.isAdmin"
                  type="button"
                  class="btn btn-sm btn-light border text-danger rounded-3"
                  title="Eliminar Reporte"
                  aria-label="Eliminar Reporte"
                  @click="$emit('eliminar', rep.id)"
                >
                  <i class="bi bi-trash"></i>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Estado Vacío Reutilizable -->
    <div v-if="reportes.length === 0" class="p-3">
      <EmptyState
        title="No se encontraron reportes"
        message="No hay registros que coincidan con los filtros territoriales o de período seleccionados."
        icon="bi-inbox"
        action-text="Registrar Primer Reporte"
        action-icon="bi-plus-circle-fill"
        @action="$emit('crear')"
      />
    </div>

    <!-- Paginador / Pasador de Páginas (> 10 registros) -->
    <div
      v-if="reportes.length > registrosPorPagina"
      class="card-footer bg-white border-top p-3 d-flex flex-column flex-sm-row align-items-center justify-content-between gap-2 d-print-none"
    >
      <div class="text-secondary fs-8">
        Mostrando <span class="fw-bold text-dark">{{ indiceInicio }}-{{ indiceFin }}</span> de <span class="fw-bold text-dark">{{ totalRegistros }}</span> registros
      </div>

      <nav aria-label="Navegación de registros">
        <ul class="pagination pagination-sm mb-0">
          <li class="page-item" :class="{ disabled: paginaActual === 1 }">
            <button
              type="button"
              class="page-link"
              aria-label="Anterior"
              :disabled="paginaActual === 1"
              @click="paginaAnterior"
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
              @click="irAPagina(pag)"
            >
              {{ pag }}
            </button>
          </li>
          <li class="page-item" :class="{ disabled: paginaActual === totalPaginas }">
            <button
              type="button"
              class="page-link"
              aria-label="Siguiente"
              :disabled="paginaActual === totalPaginas"
              @click="paginaSiguiente"
            >
              <i class="bi bi-chevron-right"></i>
            </button>
          </li>
        </ul>
      </nav>
    </div>
  </div>
</template>

<script setup>
import { toRef } from 'vue';
import { useAuthStore } from '@/stores/authStore';
import { usePagination } from '@/composables/usePagination';
import { formatDate } from '@/utils/formatters';
import EmptyState from '@/components/common/EmptyState.vue';

const props = defineProps({
  reportes: {
    type: Array,
    required: true
  },
  esAtencionCiudadano: {
    type: Boolean,
    default: false
  },
  esSoloAdmin: {
    type: Boolean,
    default: false
  }
});

defineEmits(['ver', 'editar', 'eliminar', 'toggle-estado', 'crear']);

const authStore = useAuthStore();

// Composable de paginación
const reportesRef = toRef(props, 'reportes');
const {
  paginaActual,
  registrosPorPagina,
  totalPaginas,
  totalRegistros,
  indiceInicio,
  indiceFin,
  itemsPaginados,
  irAPagina,
  paginaAnterior,
  paginaSiguiente
} = usePagination(reportesRef, 10);

const puedeEditarReporte = (rep) => {
  if (authStore.isAdmin) return true;
  if (props.esSoloAdmin) return false;
  const esPropio =
    rep.creadoPorId === authStore.userId ||
    (rep.responsablesDetalle && rep.responsablesDetalle.some((d) => d.usuarioId === authStore.userId)) ||
    (rep.responsables && rep.responsables.some((n) => n.toLowerCase() === authStore.userName.toLowerCase()));
  if (!esPropio) return false;
  if (rep.requiereSoporteFisico !== false && rep.estado === 'ENTREGADO') return false;
  return true;
};

const getDetalleTexto = (rep) => {
  if (rep.descripcion) return rep.descripcion;
  if (!rep.detalles) return 'Jornada Institucional';
  return rep.detalles.observacion || rep.detalles.tipoCaso || rep.detalles.tema || rep.detalles.area || rep.detalles.tipoInsumo || rep.detalles.tipoAyuda || rep.detalles.lugar || 'Atención en Territorio';
};
</script>
