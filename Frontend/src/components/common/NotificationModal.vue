<template>
  <div
    v-if="modalStore.isOpen"
    class="modal fade show d-block notification-modal"
    tabindex="-1"
    style="background-color: rgba(15, 23, 42, 0.65); backdrop-filter: blur(4px); z-index: 1100;"
    role="dialog"
    aria-modal="true"
  >
    <div class="modal-dialog modal-dialog-centered" style="max-width: 480px;">
      <div class="modal-content rounded-4 border-0 shadow-lg overflow-hidden animate-pop">
        
        <!-- ============================================== -->
        <!-- CASO 1: CONFIRMACIÓN DE ELIMINACIÓN (ROJO)      -->
        <!-- ============================================== -->
        <template v-if="modalStore.type === 'delete'">
          <div class="modal-header border-0 p-4 pb-2" style="background: linear-gradient(135deg, #fef2f2 0%, #fee2e2 100%);">
            <div class="d-flex align-items-start gap-3 min-w-0">
              <div class="notification-modal-icon-badge bg-white text-danger shadow-sm border border-danger-subtle">
                <i class="bi bi-trash3-fill fs-3"></i>
              </div>
              <div>
                <span class="badge bg-danger-subtle text-danger fw-bold text-uppercase px-2 py-1 rounded-pill fs-8">
                  Peligro &bull; Acción Irreversible
                </span>
                <h5 class="modal-title fw-extrabold text-danger mt-1">
                  {{ modalStore.title }}
                </h5>
              </div>
            </div>
            <button type="button" class="btn-close" aria-label="Cerrar" @click="modalStore.cancel()"></button>
          </div>

          <div class="modal-body p-4 pt-3 bg-white">
            <p class="text-secondary fs-7 mb-3">
              {{ modalStore.message }}
            </p>

            <!-- Caja de Detalle del Registro en Rojo -->
            <div v-if="modalStore.itemDetails" class="p-3 rounded-3 bg-danger bg-opacity-10 border border-danger-subtle mb-3">
              <div class="d-flex align-items-center gap-2 text-danger fw-bold fs-7 mb-1">
                <i class="bi bi-exclamation-octagon-fill"></i>
                <span>Registro a Eliminar:</span>
              </div>
              <div class="text-dark fs-8 fw-semibold font-monospace">
                {{ modalStore.itemDetails }}
              </div>
            </div>

            <div class="d-flex flex-wrap align-items-center justify-content-end gap-2 pt-2">
              <button
                type="button"
                class="btn btn-secondary-soft px-3"
                @click="modalStore.cancel()"
              >
                {{ modalStore.cancelText || 'Cancelar' }}
              </button>
              <button
                type="button"
                class="btn btn-danger-gradient px-4"
                @click="modalStore.confirm()"
              >
                <i class="bi bi-trash3 me-1"></i>
                {{ modalStore.confirmText || 'Sí, Eliminar' }}
              </button>
            </div>
          </div>
        </template>

        <!-- ============================================== -->
        <!-- CASO 2: ADVERTENCIA (TONALIDADES AMARILLAS)     -->
        <!-- ============================================== -->
        <template v-else-if="modalStore.type === 'warning'">
          <div class="modal-header border-0 p-4 pb-2" style="background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%);">
            <div class="d-flex align-items-start gap-3 min-w-0">
              <div class="notification-modal-icon-badge bg-white text-warning shadow-sm border border-warning-subtle">
                <i class="bi bi-exclamation-triangle-fill fs-3"></i>
              </div>
              <div>
                <span class="badge bg-warning text-dark fw-bold text-uppercase px-2 py-1 rounded-pill fs-8">
                  Aviso Preventivo
                </span>
                <h5 class="modal-title fw-extrabold text-dark mt-1">
                  {{ modalStore.title }}
                </h5>
              </div>
            </div>
            <button type="button" class="btn-close" aria-label="Cerrar" @click="modalStore.confirm()"></button>
          </div>

          <div class="modal-body p-4 pt-3 bg-white">
            <p class="text-secondary fs-7 mb-3">
              {{ modalStore.message }}
            </p>

            <!-- Caja de Detalle en Amarillo -->
            <div v-if="modalStore.itemDetails" class="p-3 rounded-3 bg-warning bg-opacity-10 border border-warning-subtle mb-3">
              <div class="d-flex align-items-center gap-2 text-warning fw-bold fs-7 mb-1">
                <i class="bi bi-info-circle-fill"></i>
                <span>Nota Importante:</span>
              </div>
              <div class="text-dark fs-8">
                {{ modalStore.itemDetails }}
              </div>
            </div>

            <div class="d-flex flex-wrap align-items-center justify-content-end gap-2 pt-2">
              <button
                v-if="modalStore.showCancel"
                type="button"
                class="btn btn-secondary-soft px-3"
                @click="modalStore.cancel()"
              >
                {{ modalStore.cancelText || 'Cancelar' }}
              </button>
              <button
                type="button"
                class="btn btn-warning-gradient px-4 text-dark"
                @click="modalStore.confirm()"
              >
                <i class="bi bi-check2-circle me-1"></i>
                {{ modalStore.confirmText || 'Entendido' }}
              </button>
            </div>
          </div>
        </template>

        <!-- ============================================== -->
        <!-- CASO 3: ÉXITO (TONALIDADES VERDES)             -->
        <!-- ============================================== -->
        <template v-else>
          <div class="modal-header border-0 p-4 pb-2" style="background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%);">
            <div class="d-flex align-items-start gap-3 min-w-0">
              <div class="notification-modal-icon-badge bg-white text-success shadow-sm border border-success-subtle">
                <i class="bi bi-check-circle-fill fs-3"></i>
              </div>
              <div>
                <span class="badge bg-success-subtle text-success fw-bold text-uppercase px-2 py-1 rounded-pill fs-8">
                  Operación Completada
                </span>
                <h5 class="modal-title fw-extrabold text-success mt-1">
                  {{ modalStore.title }}
                </h5>
              </div>
            </div>
            <button type="button" class="btn-close" aria-label="Cerrar" @click="modalStore.confirm()"></button>
          </div>

          <div class="modal-body p-4 pt-3 bg-white">
            <p class="text-secondary fs-7 mb-3">
              {{ modalStore.message }}
            </p>

            <!-- Caja de Detalle en Verde -->
            <div v-if="modalStore.itemDetails" class="p-3 rounded-3 bg-success bg-opacity-10 border border-success-subtle mb-3">
              <div class="d-flex align-items-center gap-2 text-success fw-bold fs-7 mb-1">
                <i class="bi bi-patch-check-fill"></i>
                <span>Comprobante de Registro:</span>
              </div>
              <div class="text-dark fs-8 fw-semibold">
                {{ modalStore.itemDetails }}
              </div>
            </div>

            <div class="d-flex flex-wrap align-items-center justify-content-end gap-2 pt-2">
              <button
                type="button"
                class="btn btn-success-gradient px-4"
                @click="modalStore.confirm()"
              >
                <i class="bi bi-check-lg me-1"></i>
                {{ modalStore.confirmText || 'Aceptar' }}
              </button>
            </div>
          </div>
        </template>

      </div>
    </div>
  </div>
</template>

<script setup>
import { useNotificationModalStore } from '@/stores/notificationModalStore';

const modalStore = useNotificationModalStore();
</script>

<style scoped>
.notification-modal-icon-badge {
  width: 52px;
  height: 52px;
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.notification-modal .modal-header {
  gap: 0.75rem;
}

.notification-modal .modal-header .btn-close {
  flex-shrink: 0;
}

@media (max-width: 575.98px) {
  .notification-modal .modal-header,
  .notification-modal .modal-body {
    padding: 1rem !important;
  }
  .notification-modal .modal-body {
    padding-top: 0.75rem !important;
  }
  .notification-modal .modal-header .btn {
    flex: 1 1 auto;
  }
}

.animate-pop {
  animation: popIn 0.25s cubic-bezier(0.16, 1, 0.3, 1);
}

@keyframes popIn {
  from {
    opacity: 0;
    transform: scale(0.92);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
</style>
