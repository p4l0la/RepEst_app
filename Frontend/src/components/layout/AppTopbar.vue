<template>
  <header class="app-topbar bg-white border-bottom px-3 px-lg-4 py-2 d-flex align-items-center justify-content-between gap-2 sticky-top">
    <div class="d-flex align-items-center gap-2 gap-lg-3 min-w-0">
      <!-- Toggle sidebar móvil -->
      <button
        class="btn btn-outline-secondary d-lg-none btn-sm border-0 flex-shrink-0"
        aria-label="Abrir Menú"
        @click="$emit('toggle-mobile')"
      >
        <i class="bi bi-list fs-4"></i>
      </button>

      <!-- Breadcrumbs -->
      <div class="d-none d-sm-block min-w-0">
        <nav aria-label="breadcrumb">
          <ol class="breadcrumb mb-0 fs-7">
            <li class="breadcrumb-item text-muted">Iremujer</li>
            <li class="breadcrumb-item text-muted">{{ currentBreadcrumbCategory }}</li>
            <li class="breadcrumb-item active text-dark fw-bold" aria-current="page">
              {{ currentBreadcrumbTitle }}
            </li>
          </ol>
        </nav>
      </div>
    </div>

    <!-- Acciones Rápidas del Topbar -->
    <div class="d-flex align-items-center gap-2 flex-shrink-0">
      <!-- Simulador de Rol con 1 clic -->
      <div v-if="demoModeEnabled" class="d-flex align-items-center bg-light p-1 rounded-pill border">
        <span class="fs-8 text-muted px-2 fw-semibold d-none d-md-inline">Simular:</span>
        <button
          type="button"
          class="btn btn-sm rounded-pill px-2 py-1 fs-8 fw-bold"
          :class="authStore.isAdmin ? 'btn-primary shadow-sm text-white' : 'text-muted'"
          @click="setRole('Admin')"
        >
          Admin
        </button>
        <button
          type="button"
          class="btn btn-sm rounded-pill px-2 py-1 fs-8 fw-bold"
          :class="!authStore.isAdmin ? 'btn-danger shadow-sm text-white' : 'text-muted'"
          @click="setRole('Trabajador')"
        >
          Trabajador
        </button>
      </div>

      <!-- Indicador Conexión Backend PostgreSQL -->
      <div
        class="badge rounded-pill d-flex align-items-center gap-1 px-3 py-2 fs-8 bg-success-subtle text-success border border-success"
        title="PostgreSQL Conectado"
      >
        <span class="live-pulse"></span>
        <span class="d-none d-md-inline">PostgreSQL Conectado</span>
      </div>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/authStore';
import { useTerritorioStore } from '@/stores/territorioStore';
import { useToastStore } from '@/stores/toastStore';

defineEmits(['toggle-mobile']);

const demoModeEnabled = import.meta.env.VITE_DEMO_MODE !== 'false';

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();
const territorioStore = useTerritorioStore();
const toastStore = useToastStore();

const currentActividadCodigo = computed(() => {
  if (route.name === 'ActividadCrud' && route.params.codigo) {
    return decodeURIComponent(route.params.codigo);
  }
  return null;
});

const currentBreadcrumbCategory = computed(() => {
  if (route.path === '/dashboard') return 'Estadística General';
  if (route.path === '/consolidados') return 'Reportes Periódicos';
  if (route.path.startsWith('/configuracion')) return 'Configuración';
  if (currentActividadCodigo.value) {
    const act = territorioStore.getActividadByCodigo(currentActividadCodigo.value);
    return act?.programa?.codigo || 'Programas';
  }
  return 'Módulo';
});

const currentBreadcrumbTitle = computed(() => {
  if (route.path === '/dashboard') return 'Dashboard';
  if (route.path === '/consolidados') return 'Consolidados Institucionales';
  if (route.name === 'ConfiguracionUsuarios') return 'Configuración de Usuarios';
  if (route.name === 'ConfiguracionProgramadoMensual') return 'Programado Mensual';
  if (route.path.startsWith('/configuracion')) return 'Configuración';
  return currentActividadCodigo.value || 'Detalle';
});

const setRole = async (role) => {
  try {
    const user = await authStore.switchUserByRole(role);
    toastStore.info('Rol Actualizado', `Modo de visualización: ${user.nombre} (${role})`);
    if (route.meta.requiresAdmin && role !== 'Admin') {
      router.push({ name: 'Dashboard' });
    }
  } catch (err) {
    toastStore.error('Error al Cambiar Rol', err.message);
  }
};
</script>
