<template>
  <div
    class="loading-container d-flex flex-column align-items-center justify-content-center p-4 text-center"
    :class="{ 'loading-overlay': overlay }"
  >
    <div
      class="spinner-border text-primary"
      :class="spinnerSizeClass"
      role="status"
    >
      <span class="visually-hidden">Cargando...</span>
    </div>
    <div v-if="message" class="text-secondary fs-7 fw-semibold mt-3 animate-pulse">
      {{ message }}
    </div>
    <slot></slot>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  message: {
    type: String,
    default: 'Cargando información institucional...'
  },
  size: {
    type: String,
    default: 'md' // 'sm' | 'md' | 'lg'
  },
  overlay: {
    type: Boolean,
    default: false
  }
});

const spinnerSizeClass = computed(() => {
  if (props.size === 'sm') return 'spinner-border-sm';
  if (props.size === 'lg') return 'spinner-lg';
  return '';
});
</script>

<style scoped>
.loading-container {
  width: 100%;
  min-height: 180px;
}

.loading-overlay {
  position: absolute;
  inset: 0;
  background-color: rgba(255, 255, 255, 0.85);
  backdrop-filter: blur(2px);
  z-index: 50;
  border-radius: inherit;
}

.spinner-lg {
  width: 3rem;
  height: 3rem;
  border-width: 0.28em;
}

.animate-pulse {
  animation: pulse 1.6s cubic-bezier(0.4, 0, 0.6, 1) infinite;
}

@keyframes pulse {
  0%, 100% {
    opacity: 1;
  }
  50% {
    opacity: 0.5;
  }
}
</style>
