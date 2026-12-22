<template>
  <div class="toast-custom-wrapper" aria-live="polite">
    <div
      v-for="toast in toastStore.toasts"
      :key="toast.id"
      class="toast-custom-card"
      :class="`border-${toast.type}`"
    >
      <!-- Circular Icon Badge -->
      <div class="toast-icon-circle" :style="getIconStyle(toast.type)">
        <i :class="getIconClass(toast.type)"></i>
      </div>

      <!-- Toast Content -->
      <div class="flex-grow-1 pe-2">
        <h6 class="mb-1 fw-bold text-dark fs-6">{{ toast.title }}</h6>
        <p class="mb-0 text-secondary fs-7" style="font-size: 0.85rem; line-height: 1.35;">
          {{ toast.message }}
        </p>
      </div>

      <!-- Close Button -->
      <button
        type="button"
        class="btn-close btn-close-sm opacity-75"
        aria-label="Cerrar"
        @click="toastStore.removeToast(toast.id)"
      ></button>
    </div>
  </div>
</template>

<script setup>
import { useToastStore } from '@/stores/toastStore';

const toastStore = useToastStore();

const getIconClass = (type) => {
  switch (type) {
    case 'success':
      return 'bi bi-check-circle-fill text-success';
    case 'danger':
      return 'bi bi-x-circle-fill text-danger';
    case 'warning':
      return 'bi bi-exclamation-triangle-fill text-warning';
    case 'info':
    default:
      return 'bi bi-info-circle-fill text-primary';
  }
};

const getIconStyle = (type) => {
  switch (type) {
    case 'success':
      return { backgroundColor: '#ecfdf5' };
    case 'danger':
      return { backgroundColor: '#fef2f2' };
    case 'warning':
      return { backgroundColor: '#fffbeb' };
    case 'info':
    default:
      return { backgroundColor: '#eff6ff' };
  }
};
</script>
