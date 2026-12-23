<template>
  <aside
    class="app-sidebar d-flex flex-column flex-shrink-0"
    :class="{ 'sidebar-open': mobileOpen }"
  >
    <!-- Logo y Header Institucional -->
    <div class="sidebar-header p-3 d-flex align-items-center justify-content-between">
      <router-link to="/dashboard" class="d-flex align-items-center gap-2 text-decoration-none text-white">
        <div class="logo-box">
          <i class="bi bi-heart-pulse-fill fs-4 text-pink"></i>
        </div>
        <div>
          <div class="fw-bold tracking-wide lh-1 text-white fs-6">IREMUJER</div>
          <span class="fs-8 text-white-50" style="font-size: 0.7rem;">Estadísticas Lara</span>
        </div>
      </router-link>

      <button
        class="btn btn-sm btn-link text-white-50 d-lg-none p-0"
        aria-label="Cerrar menú de navegación"
        @click="$emit('close-mobile')"
      >
        <i class="bi bi-x-lg fs-5"></i>
      </button>
    </div>

    <!-- Menú Navegación con Scroll -->
    <div class="sidebar-nav-body flex-grow-1 px-2 py-3">
      <!-- SECCIÓN: GENERAL -->
      <div class="nav-section-title px-3 mb-1">GENERAL</div>
      <ul class="nav nav-pills flex-column mb-3 gap-1">
        <li class="nav-item">
          <router-link
            to="/dashboard"
            class="nav-link-custom"
            :class="{ 'active': route.path === '/dashboard' }"
            @click="$emit('close-mobile')"
          >
            <i class="bi bi-grid-1x2-fill me-2"></i>
            <span>Resumen General</span>
          </router-link>
        </li>
        <li class="nav-item">
          <router-link
            to="/consolidados"
            class="nav-link-custom d-flex align-items-center justify-content-between"
            :class="{ 'active': route.path === '/consolidados' }"
            @click="$emit('close-mobile')"
          >
            <div class="d-flex align-items-center">
              <i class="bi bi-file-earmark-bar-graph-fill me-2"></i>
              <span>Consolidados (M/T/S)</span>
            </div>
            <span v-if="!authStore.isAdmin" class="badge bg-dark text-muted border border-secondary border-opacity-50 fs-8" title="Exclusivo Admin">
              <i class="bi bi-lock-fill"></i>
            </span>
          </router-link>
        </li>
      </ul>

      <!-- SECCIÓN: PROGRAMAS Y ACTIVIDADES -->
      <div class="nav-section-title px-3 mb-1">
        <span>PROGRAMAS Y ACTIVIDADES</span>
      </div>

      <div class="accordion accordion-flush" id="accordionProgramas">
        <div
          v-for="prog in territorioStore.programas"
          :key="prog.id"
          class="program-group mb-1"
        >
          <!-- Cabecera del Programa -->
          <button
            class="program-btn w-100 d-flex align-items-center justify-content-between px-3 py-2 text-start"
            :class="{ 'collapsed': !isProgramaOpen(prog.id) }"
            type="button"
            :aria-expanded="isProgramaOpen(prog.id)"
            :aria-controls="`programa-panel-${prog.id}`"
            @click="togglePrograma(prog.id)"
          >
            <div class="d-flex align-items-center gap-2 text-truncate">
              <i :class="['bi', prog.icono]" :style="{ color: prog.color }"></i>
              <span class="fw-semibold text-truncate fs-7 text-light">{{ prog.codigo }}</span>
            </div>
            <div class="d-flex align-items-center gap-1">
              <span class="badge bg-dark text-light border border-secondary border-opacity-50 px-2 py-0 fs-8">
                {{ prog.actividades.length }}
              </span>
              <i class="bi bi-chevron-down arrow-icon"></i>
            </div>
          </button>

          <!-- Lista de Actividades con animación suave -->
          <div
            :id="`programa-panel-${prog.id}`"
            class="sidebar-collapse"
            :class="{ 'is-open': isProgramaOpen(prog.id) }"
            :aria-hidden="!isProgramaOpen(prog.id)"
          >
            <div class="sidebar-collapse-inner">
              <div class="ps-3 pe-1 py-1">
                <router-link
                  v-for="act in prog.actividades"
                  :key="act.id"
                  :to="`/actividad/${encodeURIComponent(act.codigo)}`"
                  class="activity-link d-flex align-items-center justify-content-between py-1 px-2 rounded-2 my-1"
                  :class="{ 'active-activity': currentActividadCodigo === act.codigo }"
                  :tabindex="isProgramaOpen(prog.id) ? 0 : -1"
                  @click="$emit('close-mobile')"
                >
                  <div class="d-flex align-items-center gap-2 text-truncate pe-1">
                    <span class="activity-bullet"></span>
                    <span class="text-truncate fs-7" :title="act.descripcionResumida || act.nombre">{{ act.tituloSidebar || act.codigo }}</span>
                  </div>
                  <span
                    v-if="getCountForActivity(act.codigo) > 0"
                    class="badge rounded-pill bg-pink-pill"
                  >
                    {{ getCountForActivity(act.codigo) }}
                  </span>
                </router-link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- SECCIÓN: CONFIGURACIÓN -->
      <div class="program-group mb-2 mt-3">
        <button
          class="program-btn w-100 d-flex align-items-center justify-content-between px-3 py-2 text-start"
          :class="{ 'collapsed': !configOpen }"
          type="button"
          :aria-expanded="configOpen"
          aria-controls="configuracion-panel"
          @click="toggleConfig"
        >
          <div class="d-flex align-items-center gap-2 text-truncate">
            <i class="bi bi-gear-fill"></i>
            <span class="fw-bold text-uppercase fs-8" style="letter-spacing: 0.08em;">Configuración</span>
          </div>
          <div class="d-flex align-items-center gap-1">
            <span v-if="!authStore.isAdmin" class="badge bg-dark text-muted border border-secondary border-opacity-50 fs-8" title="Exclusivo Admin">
              <i class="bi bi-lock-fill"></i>
            </span>
            <i class="bi bi-chevron-down arrow-icon"></i>
          </div>
        </button>

        <div
          id="configuracion-panel"
          class="sidebar-collapse"
          :class="{ 'is-open': configOpen }"
          :aria-hidden="!configOpen"
        >
          <div class="sidebar-collapse-inner">
            <div class="ps-3 pe-1 py-1">
              <router-link
                to="/configuracion/programado-mensual"
                class="activity-link d-flex align-items-center justify-content-between py-1 px-2 rounded-2 my-1"
                :class="{ 'active-activity': isConfigRoute('ConfiguracionProgramadoMensual') }"
                :tabindex="configOpen ? 0 : -1"
                @click="$emit('close-mobile')"
              >
                <div class="d-flex align-items-center gap-2 text-truncate pe-1">
                  <span class="activity-bullet"></span>
                  <span class="text-truncate fs-7">Programado Mensual</span>
                </div>
              </router-link>

              <router-link
                to="/configuracion/usuarios"
                class="activity-link d-flex align-items-center justify-content-between py-1 px-2 rounded-2 my-1"
                :class="{ 'active-activity': isConfigRoute('ConfiguracionUsuarios') }"
                :tabindex="configOpen ? 0 : -1"
                @click="$emit('close-mobile')"
              >
                <div class="d-flex align-items-center gap-2 text-truncate pe-1">
                  <span class="activity-bullet"></span>
                  <span class="text-truncate fs-7">Configuración de Usuarios</span>
                </div>
              </router-link>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- TARJETA DE PERFIL INFERIOR -->
    <div class="sidebar-footer p-3 border-top border-secondary border-opacity-25">
      <div class="profile-card d-flex align-items-center justify-content-between p-2 rounded-3">
        <div class="d-flex align-items-center gap-2 text-truncate">
          <img
            :src="authStore.currentUser?.avatar || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100'"
            alt="Avatar"
            class="rounded-circle profile-img"
          />
          <div class="text-truncate">
            <div class="fw-bold text-white fs-7 text-truncate">
              {{ authStore.currentUser?.nombre || 'Usuario' }}
            </div>
            <div class="d-flex align-items-center gap-1 mt-1">
              <span
                class="badge px-2 py-0 fs-8"
                :class="authStore.isAdmin ? 'bg-primary' : 'bg-pink-badge'"
              >
                {{ authStore.currentUser?.rol }}
              </span>
              <span class="text-muted fs-8" style="font-size: 0.68rem;">Lara</span>
            </div>
          </div>
        </div>

        <div class="d-flex align-items-center">
          <button
            v-if="demoModeEnabled"
            class="btn btn-sm btn-icon-dark text-muted me-1"
            title="Alternar Rol (Admin / Trabajador)"
            @click="toggleTestRole"
          >
            <i class="bi bi-arrow-repeat"></i>
          </button>
          <button
            class="btn btn-sm btn-icon-dark text-danger"
            title="Cerrar Sesión"
            @click="handleLogout"
          >
            <i class="bi bi-box-arrow-right"></i>
          </button>
        </div>
      </div>
    </div>
  </aside>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/authStore';
import { useTerritorioStore } from '@/stores/territorioStore';
import { useReportesStore } from '@/stores/reportesStore';
import { useToastStore } from '@/stores/toastStore';

defineProps({
  mobileOpen: {
    type: Boolean,
    default: false
  }
});

defineEmits(['close-mobile']);

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();
const territorioStore = useTerritorioStore();
const reportesStore = useReportesStore();
const toastStore = useToastStore();

const isConfigPath = (path) => path.startsWith('/configuracion');
const openProgramaId = ref(isConfigPath(route.path) ? null : 'prog-01');
const configOpen = ref(isConfigPath(route.path));

watch(
  () => route.path,
  (newPath) => {
    if (isConfigPath(newPath)) {
      configOpen.value = true;
      openProgramaId.value = null;
    }
  }
);

const isConfigRoute = (routeName) => route.name === routeName;
const isProgramaOpen = (id) => openProgramaId.value === id;

const currentActividadCodigo = computed(() => {
  if (route.name === 'ActividadCrud' && route.params.codigo) {
    return decodeURIComponent(route.params.codigo);
  }
  return null;
});

// Al cambiar de actividad, abre exclusivamente su programa y cierra los demás
watch(currentActividadCodigo, (newCod) => {
  if (newCod) {
    const prog = territorioStore.programas.find(p => p.actividades.some(a => a.codigo === newCod));
    if (prog) {
      openProgramaId.value = prog.id;
      configOpen.value = false;
    }
  }
}, { immediate: true });

// Un solo desplegable abierto a la vez: al abrir un programa se cierra Configuración y viceversa
const togglePrograma = (id) => {
  if (openProgramaId.value === id) {
    openProgramaId.value = null;
  } else {
    openProgramaId.value = id;
    configOpen.value = false;
  }
};

const toggleConfig = () => {
  if (configOpen.value) {
    configOpen.value = false;
  } else {
    configOpen.value = true;
    openProgramaId.value = null;
  }
};

const getCountForActivity = (actCodigo) => {
  return reportesStore.reportes.filter(r => r.actividadCodigo === actCodigo).length;
};

const demoModeEnabled = import.meta.env.VITE_DEMO_MODE !== 'false';

const toggleTestRole = async () => {
  try {
    const newRole = authStore.isAdmin ? 'Trabajador' : 'Admin';
    const user = await authStore.switchUserByRole(newRole);
    toastStore.info('Rol Cambiado', `Sesión activa como: ${user.nombre} (${newRole})`);
    if (route.meta.requiresAdmin && newRole !== 'Admin') {
      router.push({ name: 'Dashboard' });
    }
  } catch (err) {
    toastStore.error('Error al Cambiar Rol', err.message);
  }
};

const handleLogout = async () => {
  await authStore.logout();
  toastStore.info('Sesión Finalizada', 'Hasta pronto');
  router.push({ name: 'Login' });
};
</script>
