<template>
  <div class="pastel-header page-header p-4 rounded-4 mb-4 border">
    <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
      <div>
        <div class="d-flex align-items-center gap-2 mb-1 flex-wrap">
          <span class="badge bg-primary-subtle text-primary border border-primary-subtle fw-bold px-3 py-1 rounded-pill fs-8">
            {{ programa?.codigo || 'IREMUJER' }}
          </span>
          <span class="badge bg-pink-soft text-pink-dark border border-pink-subtle fw-bold px-3 py-1 rounded-pill fs-8">
            {{ actividad?.codigo }}
          </span>
          <span class="badge bg-white text-dark border fw-bold px-3 py-1 rounded-pill fs-8 shadow-xs">
            <i class="bi bi-bullseye text-primary me-1"></i> Meta {{ mesActualNombre }}: <span class="text-primary">{{ metaMesActual }}</span>
          </span>
          <span v-if="esSoloAdmin" class="badge bg-dark-subtle text-dark border border-dark-subtle fw-semibold px-3 py-1 rounded-pill fs-8">
            <i class="bi bi-shield-lock me-1"></i> Registro Administrativo (Solo Admin, Sin Soporte Físico)
          </span>
          <span v-else-if="esAtencionCiudadano" class="badge bg-info-subtle text-info border border-info-subtle fw-semibold px-3 py-1 rounded-pill fs-8">
            <i class="bi bi-laptop me-1"></i> Registro Digital Continuo (Sin Soporte Físico)
          </span>
        </div>
        <h2 class="fw-extrabold text-dark mb-1 tracking-tight">
          {{ actividad?.nombre || actividad?.codigo }}
        </h2>
        <p class="text-secondary mb-0 fs-7">
          {{ actividad?.descripcionResumida || programa?.descripcion }}
        </p>
      </div>

      <!-- Acciones: Ver Reporte y Botón Nuevo Reporte -->
      <div class="page-header-actions d-print-none">
        <button
          type="button"
          class="btn btn-pdf-export px-3 py-2 rounded-4 shadow-sm"
          title="Ver, descargar o imprimir informe oficial de esta actividad"
          aria-label="Ver Reporte"
          @click="$emit('exportar-pdf')"
        >
          <i class="bi bi-file-earmark-text-fill fs-6"></i>
          <span class="d-none d-sm-inline fw-semibold fs-7">Ver Reporte</span>
        </button>

        <button
          v-if="!esSoloAdmin || authStore.isAdmin"
          type="button"
          class="btn btn-primary-gradient px-3 py-2 rounded-4"
          aria-label="Nuevo Reporte"
          @click="$emit('crear')"
        >
          <i class="bi bi-plus-circle-fill"></i>
          <span class="d-none d-sm-inline">Nuevo Reporte</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useAuthStore } from '@/stores/authStore';
import { useMetasStore, getMesActualNombre } from '@/stores/metasStore';

const props = defineProps({
  actividad: {
    type: Object,
    default: null
  },
  programa: {
    type: Object,
    default: null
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

defineEmits(['crear', 'exportar-pdf']);

const authStore = useAuthStore();
const metasStore = useMetasStore();
const mesActualNombre = getMesActualNombre();

const metaMesActual = computed(() => {
  if (!props.actividad?.codigo) return 0;
  return metasStore.getMetaMesActual(props.actividad.codigo);
});
</script>
