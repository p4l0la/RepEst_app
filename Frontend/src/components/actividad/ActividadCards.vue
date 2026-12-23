<template>
  <div v-if="reportes.length === 0" class="col-12">
    <EmptyState
      title="No se encontraron reportes"
      message="No hay tarjetas disponibles con los criterios de búsqueda activos."
      icon="bi-grid"
    />
  </div>
  <div v-else class="row g-3">
    <div
      v-for="rep in reportes"
      :key="rep.id"
      class="col-sm-6 col-xl-4"
    >
      <div class="card card-modern p-3 h-100 d-flex flex-column justify-content-between">
        <div>
          <div class="d-flex align-items-center justify-content-between mb-2">
            <span class="badge bg-primary-subtle text-primary border border-primary-subtle fw-bold fs-8">{{ rep.id }}</span>
            <span v-if="esAtencionCiudadano" class="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-2 py-1 fs-8">
              <i class="bi bi-check-circle-fill text-success me-1"></i> Digital
            </span>
            <span
              v-else
              class="badge-status"
              :class="[
                rep.estado === 'ENTREGADO' ? 'badge-status-delivered' : 'badge-status-pending',
                authStore.isAdmin ? 'clickable' : ''
              ]"
              @click="$emit('toggle-estado', rep)"
            >
              <i :class="rep.estado === 'ENTREGADO' ? 'bi bi-check-circle-fill' : 'bi bi-clock-history'"></i>
              {{ rep.estado }}
            </span>
          </div>

          <h6 class="fw-bold text-dark mb-1">{{ getDetallePrincipal(rep) }}</h6>
          <p class="text-secondary fs-8 mb-3">{{ getDetalleSecundario(rep) }}</p>

          <div class="p-2 bg-light rounded-3 mb-3 border">
            <div class="d-flex align-items-center gap-1 text-muted fs-8 mb-1">
              <i class="bi bi-geo-alt-fill text-danger"></i>
              <span class="fw-semibold text-dark">{{ rep.municipio }}</span>
            </div>
            <div class="fs-8 text-secondary ps-3 mb-1">
              {{ rep.parroquia }}
              <span v-if="rep.comuna && rep.comuna !== 'Sin Comuna Asignada'"> &bull; {{ rep.comuna }}</span>
            </div>
            <div v-if="rep.direccionLugar" class="fs-8 text-dark fw-semibold ps-3 text-truncate" :title="rep.direccionLugar">
              <i class="bi bi-pin-map text-primary me-1"></i>{{ rep.direccionLugar }}
            </div>
          </div>
        </div>

        <div>
          <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 pt-2 border-top">
            <div class="d-flex align-items-center gap-2 min-w-0">
              <div class="avatar-circle">
                {{ formatInitials(rep.responsablePrincipal || rep.responsables?.[0]) }}
              </div>
              <div class="min-w-0">
                <div class="fw-bold text-dark fs-8 text-truncate">{{ rep.responsablePrincipal || rep.responsables?.[0] }}</div>
                <div class="text-muted fs-8" style="font-size: 0.7rem;">{{ formatDate(rep.fecha) }}</div>
              </div>
            </div>

            <div class="d-flex align-items-center gap-1 flex-shrink-0">
              <span class="badge bg-primary text-white fw-bold px-2 py-1 rounded-pill fs-8">
                {{ rep.totalBeneficiarios }} beneficiarias
              </span>
              <button class="btn btn-sm btn-light border" aria-label="Editar reporte" @click="$emit('editar', rep)">
                <i class="bi bi-pencil"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { useAuthStore } from '@/stores/authStore';
import { formatDate, formatInitials } from '@/utils/formatters';
import EmptyState from '@/components/common/EmptyState.vue';

defineProps({
  reportes: {
    type: Array,
    required: true
  },
  esAtencionCiudadano: {
    type: Boolean,
    default: false
  }
});

defineEmits(['editar', 'toggle-estado']);

const authStore = useAuthStore();

const getDetallePrincipal = (rep) => {
  if (rep.descripcion) return rep.descripcion;
  if (!rep.detalles) return 'Jornada Institucional';
  return rep.detalles.area || rep.detalles.tema || rep.detalles.tipoInsumo || rep.detalles.tipoAyuda || rep.detalles.tipoCaso || rep.detalles.observacion || 'Atención en Territorio';
};

const getDetalleSecundario = (rep) => {
  if (rep.descripcion && rep.detalles?.lugar) return rep.detalles.lugar;
  if (!rep.detalles) return '';
  return rep.detalles.tipoCaso || rep.detalles.emprendimiento || rep.detalles.lugar || rep.detalles.beneficiaria || rep.detalles.aliado || '';
};
</script>
