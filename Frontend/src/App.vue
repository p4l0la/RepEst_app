<template>
  <router-view></router-view>
</template>

<script setup>
import { watch } from 'vue';
import { useAuthStore } from '@/stores/authStore';
import { useTerritorioStore } from '@/stores/territorioStore';
import { useReportesStore } from '@/stores/reportesStore';
import { useMetasStore } from '@/stores/metasStore';

const authStore = useAuthStore();
const territorioStore = useTerritorioStore();
const reportesStore = useReportesStore();
const metasStore = useMetasStore();

watch(
  () => authStore.isAuthenticated,
  async (autenticado) => {
    if (autenticado) {
      await Promise.all([
        territorioStore.initTerritorio(true),
        reportesStore.cargarReportes(),
        metasStore.cargarMetas()
      ]);
    } else {
      territorioStore.resetTerritorio();
      reportesStore.resetReportes();
      metasStore.resetMetasState();
    }
  },
  { immediate: true }
);
</script>
