<template>
  <div class="dashboard-view">
    <!-- BIENVENIDA Y ACCIONES RÁPIDAS -->
    <div class="welcome-card card-modern p-4 mb-4 border-0 position-relative overflow-hidden">
      <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 position-relative z-1">
        <div>
          <div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill bg-white shadow-sm mb-2">
            <span class="pulse-dot"></span>
            <span class="fs-8 fw-bold text-primary text-uppercase tracking-wider">
              {{ authStore.isAdmin ? 'Panel de Control de la Dirección' : 'Portal de Autoservicio del Servidor Social' }}
            </span>
          </div>
          <h2 class="fw-extrabold text-dark mb-1">
            Bienvenida, {{ authStore.currentUser?.nombre }}
          </h2>
          <p class="text-secondary mb-0 fs-7">
            {{ authStore.isAdmin 
              ? 'Monitoreo consolidado de metas físicas, estadísticas comunales y control de recepción de carpetas.' 
              : 'Consulta tus metas acumuladas y revisa los reportes pendientes por entregar en físico en oficina.' 
            }}
          </p>
        </div>

        <!-- Botones de Acción Rápida -->
        <div class="d-flex align-items-center gap-2">
          <router-link
            to="/actividad/01-ATENCI%C3%93N%20AL%20CIUDADANO"
            class="btn btn-primary-gradient px-3 py-2 rounded-4 fs-7"
          >
            <i class="bi bi-plus-circle-fill me-1"></i> Nuevo Reporte
          </router-link>
          <router-link
            to="/consolidados"
            class="btn btn-secondary-soft px-3 py-2 rounded-4 fs-7"
          >
            <i class="bi bi-file-earmark-bar-graph me-1"></i> Ver Informes
          </router-link>
        </div>
      </div>
    </div>

    <!-- VISTA DIFERENCIADA POR ROL -->
    <AdminDashboard v-if="authStore.isAdmin" />
    <TrabajadorDashboard v-else />
  </div>
</template>

<script setup>
import { useAuthStore } from '@/stores/authStore';
import AdminDashboard from '@/components/dashboard/AdminDashboard.vue';
import TrabajadorDashboard from '@/components/dashboard/TrabajadorDashboard.vue';

const authStore = useAuthStore();
</script>
