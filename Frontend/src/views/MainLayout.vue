<template>
  <div class="app-container">
    <!-- Overlay móvil -->
    <div
      v-if="mobileSidebarOpen"
      class="sidebar-backdrop d-lg-none"
      @click="mobileSidebarOpen = false"
    ></div>

    <!-- Sidebar Modular Oscuro -->
    <AppSidebar
      :mobile-open="mobileSidebarOpen"
      @close-mobile="mobileSidebarOpen = false"
    />

    <!-- Área Principal de Contenido -->
    <div class="app-main">
      <!-- Topbar Modular -->
      <AppTopbar
        @toggle-mobile="mobileSidebarOpen = !mobileSidebarOpen"
      />

      <!-- Vista Enrutada — único área con scroll vertical -->
      <main class="content-body p-3 p-lg-4">
        <router-view v-slot="{ Component }">
          <transition name="page" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </main>
    </div>

    <!-- Contenedor Global de Toasts y Modales de Notificación -->
    <ToastContainer />
    <NotificationModal />
  </div>
</template>

<script setup>
import { ref } from 'vue';
import AppSidebar from '@/components/layout/AppSidebar.vue';
import AppTopbar from '@/components/layout/AppTopbar.vue';
import ToastContainer from '@/components/common/ToastContainer.vue';
import NotificationModal from '@/components/common/NotificationModal.vue';

const mobileSidebarOpen = ref(false);
</script>
