<template>
  <div class="configuracion-usuarios-view pb-5">
    <!-- ENCABEZADO INSTITUCIONAL -->
    <div class="pastel-header page-header p-4 rounded-4 mb-4 border bg-white shadow-sm">
      <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
        <div>
          <div class="d-flex flex-wrap align-items-center gap-2 mb-1">
            <span class="badge bg-primary text-white fw-bold px-3 py-1 rounded-pill fs-8">
              <i class="bi bi-gear-fill me-1"></i> Módulo de Configuración
            </span>
            <span class="badge bg-secondary-subtle text-secondary border fw-semibold px-2 py-1 rounded-pill fs-8">
              Administración de Accesos
            </span>
          </div>
          <h2 class="fw-extrabold text-dark mb-1 tracking-tight">
            Configuración de Usuarios
          </h2>
          <p class="text-secondary mb-0 fs-7">
            Actualiza tus datos de cuenta, aprueba solicitudes de acceso y administra los usuarios registrados en el sistema.
          </p>
        </div>
      </div>
    </div>

    <ConfiguracionUsuariosPanel />
  </div>
</template>

<script setup>
import ConfiguracionUsuariosPanel from '@/components/configuracion/ConfiguracionUsuariosPanel.vue';
</script>
