<template>
  <div
    class="modal fade show d-block"
    tabindex="-1"
    role="dialog"
    aria-modal="true"
    :aria-labelledby="titleId"
    @keydown.esc="$emit('close')"
  >
    <!-- BACKDROP BLUR OSCURO -->
    <div
      class="base-modal-backdrop"
      @click="onBackdropClick"
    ></div>

    <div
      class="modal-dialog modal-dialog-centered base-modal-dialog"
      :class="{ 'modal-dialog-scrollable': scrollable, 'modal-lg': size === 'lg', 'modal-sm': size === 'sm', 'modal-xl': size === 'xl' }"
      :style="customMaxWidth ? { maxWidth: customMaxWidth } : {}"
    >
      <div class="modal-content rounded-4 border-0 shadow-lg overflow-hidden animate-pop">
        
        <!-- HEADER DEL MODAL -->
        <div
          class="modal-header border-0 p-4 pb-3 align-items-start"
          :style="{ background: headerGradient || defaultHeaderGradient }"
        >
          <slot name="header">
            <div class="d-flex align-items-start gap-3 w-100 pe-3 min-w-0">
              <div v-if="icon" class="modal-icon-badge shadow-sm" :class="iconBadgeClass">
                <i :class="['bi', icon, 'fs-4']"></i>
              </div>
              <div class="flex-grow-1 min-w-0">
                <div class="d-flex align-items-center gap-2 mb-1 flex-wrap">
                  <span
                    v-if="badgeText"
                    class="badge fw-bold text-uppercase px-2 py-1 rounded-pill fs-8"
                    :class="badgeClass"
                  >
                    {{ badgeText }}
                  </span>
                  <slot name="header-badge"></slot>
                </div>
                <h5 :id="titleId" class="modal-title fw-bold text-dark mb-0">
                  {{ title }}
                </h5>
                <div v-if="subtitle" class="text-secondary fs-8 mt-1">
                  {{ subtitle }}
                </div>
              </div>
            </div>
          </slot>
          <button
            type="button"
            class="btn-close flex-shrink-0"
            aria-label="Cerrar modal"
            @click="$emit('close')"
          ></button>
        </div>

        <!-- CUERPO DEL MODAL -->
        <div class="modal-body p-4 bg-white" :class="bodyClass">
          <slot></slot>
        </div>

        <!-- FOOTER OPCIONAL -->
        <div v-if="$slots.footer" class="modal-footer border-top p-3 px-4 bg-white d-flex flex-wrap align-items-center gap-2">
          <slot name="footer"></slot>
        </div>

      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  title: {
    type: String,
    default: ''
  },
  subtitle: {
    type: String,
    default: ''
  },
  icon: {
    type: String,
    default: ''
  },
  badgeText: {
    type: String,
    default: ''
  },
  badgeVariant: {
    type: String,
    default: 'primary'
  },
  size: {
    type: String,
    default: '' // 'sm' | 'lg' | 'xl'
  },
  customMaxWidth: {
    type: String,
    default: ''
  },
  headerGradient: {
    type: String,
    default: ''
  },
  scrollable: {
    type: Boolean,
    default: false
  },
  closeOnBackdrop: {
    type: Boolean,
    default: true
  },
  bodyClass: {
    type: String,
    default: ''
  }
});

const emit = defineEmits(['close']);

const titleId = computed(() => `modal-title-${Math.random().toString(36).substr(2, 9)}`);

const defaultHeaderGradient = 'linear-gradient(135deg, #f0f4ff 0%, #fdf2f8 100%)';

const badgeClass = computed(() => {
  return `bg-${props.badgeVariant} text-white`;
});

const iconBadgeClass = computed(() => {
  return 'bg-white text-primary border';
});

const onBackdropClick = () => {
  if (props.closeOnBackdrop) {
    emit('close');
  }
};
</script>

<style scoped>
.base-modal-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.65);
  backdrop-filter: blur(4px);
  z-index: 1070;
  animation: fadeIn 0.2s ease;
}

.modal-dialog {
  z-index: 1075;
  width: calc(100% - 1.5rem);
  max-height: calc(100vh - 1.5rem);
  max-height: calc(100dvh - 1.5rem);
}

.base-modal-dialog .modal-content {
  max-height: calc(100vh - 1.5rem);
  max-height: calc(100dvh - 1.5rem);
  display: flex;
  flex-direction: column;
}

.base-modal-dialog .modal-header {
  flex-shrink: 0;
  flex-wrap: nowrap;
  gap: 0.75rem;
}

.base-modal-dialog .modal-body {
  overflow-y: auto;
  overscroll-behavior: contain;
  -webkit-overflow-scrolling: touch;
}

.base-modal-dialog .modal-footer {
  flex-shrink: 0;
}

@media (max-width: 575.98px) {
  .modal-dialog {
    width: calc(100% - 1rem);
    margin: 0.5rem auto;
    max-height: calc(100vh - 1rem);
    max-height: calc(100dvh - 1rem);
  }
  .base-modal-dialog .modal-content {
    max-height: calc(100vh - 1rem);
    max-height: calc(100dvh - 1rem);
  }
  .base-modal-dialog .modal-header {
    padding: 1rem 1rem 0.75rem !important;
  }
  .base-modal-dialog .modal-body {
    padding: 1rem !important;
  }
  .base-modal-dialog .modal-footer {
    padding: 0.75rem 1rem !important;
  }
  .base-modal-dialog .modal-footer > div {
    width: 100%;
  }
}

.modal-icon-badge {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.animate-pop {
  animation: popIn 0.22s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes popIn {
  from {
    opacity: 0;
    transform: scale(0.95);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
