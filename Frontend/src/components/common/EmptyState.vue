<template>
  <div class="empty-state-card text-center p-5 rounded-4 bg-white border border-dashed my-3">
    <div class="empty-icon-wrapper mx-auto mb-3 shadow-sm" :class="iconBgClass">
      <i :class="['bi', icon, iconColorClass, 'fs-2']"></i>
    </div>
    <h5 class="fw-bold text-dark mb-1">
      {{ title }}
    </h5>
    <p class="text-secondary fs-7 mb-4 mx-auto" style="max-width: 440px;">
      {{ message }}
    </p>
    <div v-if="$slots.action" class="d-flex justify-content-center gap-2">
      <slot name="action"></slot>
    </div>
    <div v-else-if="actionText" class="d-flex justify-content-center">
      <button
        type="button"
        class="btn btn-primary-gradient px-4 py-2 rounded-3 fs-7"
        @click="$emit('action')"
      >
        <i v-if="actionIcon" :class="['bi', actionIcon, 'me-1']"></i>
        {{ actionText }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  title: {
    type: String,
    default: 'No se encontraron registros'
  },
  message: {
    type: String,
    default: 'No hay datos disponibles para mostrar con los filtros o parámetros actuales.'
  },
  icon: {
    type: String,
    default: 'bi-inbox-fill'
  },
  variant: {
    type: String,
    default: 'primary' // 'primary' | 'secondary' | 'warning' | 'info'
  },
  actionText: {
    type: String,
    default: ''
  },
  actionIcon: {
    type: String,
    default: 'bi-plus-circle'
  }
});

defineEmits(['action']);

const iconBgClass = computed(() => {
  return `bg-${props.variant}-subtle border border-${props.variant}-subtle`;
});

const iconColorClass = computed(() => {
  return `text-${props.variant}`;
});
</script>

<style scoped>
.empty-state-card {
  border-style: dashed !important;
  border-color: #cbd5e1 !important;
}

.empty-icon-wrapper {
  width: 64px;
  height: 64px;
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
}
</style>
