<template>
  <div class="login-page min-vh-100 d-flex align-items-stretch">
    <!-- Panel Izquierdo: Branding y Degradado Institucional -->
    <div class="col-lg-6 d-none d-lg-flex flex-column justify-content-between p-5 text-white login-left-panel position-relative overflow-hidden">
      <!-- Decoración geométrica flotante -->
      <div class="shape-circle shape-1"></div>
      <div class="shape-circle shape-2"></div>
      <div class="shape-circle shape-3"></div>

      <!-- Header del panel -->
      <div class="position-relative z-1 d-flex align-items-center gap-3">
        <div class="brand-badge-icon shadow-sm">
          <i class="bi bi-heart-pulse-fill fs-3"></i>
        </div>
        <div>
          <span class="badge bg-white text-primary fw-bold text-uppercase px-3 py-2 rounded-pill shadow-sm">
            Estado Bolivariano de Lara
          </span>
          <h4 class="mt-2 mb-0 fw-bold tracking-wide">IREMUJER</h4>
        </div>
      </div>

      <!-- Mensaje Central -->
      <div class="position-relative z-1 my-auto py-5 pe-lg-4">
        <div class="d-inline-flex align-items-center gap-2 px-3 py-1 rounded-pill bg-white bg-opacity-20 backdrop-blur mb-4">
          <span class="status-dot"></span>
          <span class="fs-7 fw-semibold text-white">Sistema Estadístico en Tiempo Real v2.5</span>
        </div>
        <h1 class="display-5 fw-extrabold mb-3 line-height-tight">
          Gestión y Reportes en Tiempo Real
        </h1>
        <p class="lead text-white-50 fs-5 mb-4">
          Plataforma centralizada de control de metas físicas, atención integral a la mujer larense, registro comunal y validación de expedientes en papel.
        </p>

        <!-- Píldoras de Impacto -->
        <div class="row g-3 pt-2">
          <div class="col-sm-4">
            <div class="info-metric-card p-3 rounded-4">
              <h3 class="fw-bold mb-1">05</h3>
              <p class="mb-0 text-white-50 fs-7">Programas Activos</p>
            </div>
          </div>
          <div class="col-sm-4">
            <div class="info-metric-card p-3 rounded-4">
              <h3 class="fw-bold mb-1">9</h3>
              <p class="mb-0 text-white-50 fs-7">Municipios de Lara</p>
            </div>
          </div>
          <div class="col-sm-4">
            <div class="info-metric-card p-3 rounded-4">
              <h3 class="fw-bold mb-1">100%</h3>
              <p class="mb-0 text-white-50 fs-7">Auditoría Física</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Footer del panel -->
      <div class="position-relative z-1 text-white-50 fs-7">
        &copy; 2027 Instituto Regional de la Mujer - Gobernación de Lara. Todos los derechos reservados.
      </div>
    </div>

    <!-- Panel Derecho: Formulario Limpio -->
    <div class="col-12 col-lg-6 d-flex flex-column justify-content-center p-4 p-md-5 bg-light-panel">
      <div class="login-form-container mx-auto w-100">
        <!-- Logo y Encabezado Móvil/Desktop -->
        <div class="text-center text-lg-start mb-4">
          <div class="d-inline-flex align-items-center justify-content-center bg-white p-3 rounded-4 shadow-sm mb-3">
            <i class="bi bi-heart-pulse-fill text-primary fs-2"></i>
          </div>
          <h2 class="fw-bold text-dark mb-1">¡Hola! Bienvenido de nuevo</h2>
          <p class="text-muted">Ingresa tus credenciales para acceder a la gestión de Iremujer</p>
        </div>

        <!-- Alerta de Error si ocurre -->
        <div v-if="authStore.error" class="alert alert-danger rounded-4 py-2 px-3 fs-7 mb-3 d-flex align-items-center gap-2">
          <i class="bi bi-exclamation-octagon-fill"></i>
          <span>{{ authStore.error }}</span>
        </div>

        <!-- Formulario -->
        <form @submit.prevent="handleLogin" class="needs-validation">
          <div class="mb-3">
            <label class="form-label text-secondary fw-semibold fs-7 mb-1">Cédula o Correo Institucional</label>
            <div class="input-group input-group-lg rounded-4 overflow-hidden border">
              <span class="input-group-text bg-white border-0 text-muted ps-3">
                <i class="bi bi-person-badge"></i>
              </span>
              <input
                v-model="identifier"
                type="text"
                class="form-control border-0 bg-white fs-6 py-3"
                placeholder="Ej: V-12345678 o admin@iremujer.gob.ve"
                required
              />
            </div>
          </div>

          <div class="mb-3">
            <div class="d-flex justify-content-between align-items-center mb-1">
              <label class="form-label text-secondary fw-semibold fs-7 mb-0">Contraseña</label>
              <a href="#" class="text-primary text-decoration-none fs-7 fw-semibold" @click.prevent="showForgotNotice">
                ¿Olvidaste tu clave?
              </a>
            </div>
            <div class="input-group input-group-lg rounded-4 overflow-hidden border">
              <span class="input-group-text bg-white border-0 text-muted ps-3">
                <i class="bi bi-lock"></i>
              </span>
              <input
                v-model="password"
                :type="showPassword ? 'text' : 'password'"
                class="form-control border-0 bg-white fs-6 py-3"
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                class="input-group-text bg-white border-0 text-muted pe-3"
                @click="showPassword = !showPassword"
              >
                <i :class="showPassword ? 'bi bi-eye-slash' : 'bi bi-eye'"></i>
              </button>
            </div>
          </div>

          <div class="d-flex align-items-center justify-content-between mb-4">
            <div class="form-check">
              <input class="form-check-input" type="checkbox" id="recordar" v-model="rememberMe" checked />
              <label class="form-check-label text-secondary fs-7" for="recordar">
                Recordar mi sesión en este equipo
              </label>
            </div>
          </div>

          <button
            type="submit"
            class="btn btn-primary-gradient w-100 py-3 rounded-4 fs-6 shadow-sm mb-3"
            :disabled="authStore.loading"
          >
            <span v-if="authStore.loading" class="spinner-border spinner-border-sm me-2"></span>
            <i v-else class="bi bi-box-arrow-in-right me-2"></i>
            Iniciar Sesión
          </button>

          <div class="text-center mb-4">
            <span class="text-muted fs-7">¿No tienes cuenta?</span>
            <button
              type="button"
              class="btn btn-link text-primary fw-semibold fs-7 text-decoration-none p-0 ms-1"
              @click="abrirSolicitudAcceso"
            >
              Solicitar acceso al sistema
            </button>
          </div>
        </form>

        <!-- Selector rápido de rol de prueba para el revisor/usuario -->
        <div v-if="demoModeEnabled" class="fast-role-switch p-3 p-md-4 rounded-4 bg-white border shadow-sm">
          <div class="d-flex align-items-center gap-2 mb-2">
            <i class="bi bi-lightning-charge-fill text-warning"></i>
            <span class="fw-bold text-dark fs-7">Acceso Rápido para Pruebas (Demo UI)</span>
          </div>
          <p class="text-muted fs-8 mb-3" style="font-size: 0.8rem;">
            Haz clic en cualquiera de los dos perfiles para probar los permisos de la interfaz al instante:
          </p>

          <div class="row g-2">
            <div class="col-6">
              <button
                type="button"
                class="btn btn-outline-primary w-100 py-2 rounded-3 text-start justify-content-start d-flex align-items-center gap-2 role-btn"
                @click="quickLogin('Admin')"
              >
                <span class="role-icon-pill bg-primary text-white">
                  <i class="bi bi-shield-check"></i>
                </span>
                <div>
                  <div class="fw-bold fs-7">Rol Admin</div>
                  <div class="text-muted" style="font-size: 0.72rem;">Dra. Alvarado</div>
                </div>
              </button>
            </div>

            <div class="col-6">
              <button
                type="button"
                class="btn btn-outline-secondary w-100 py-2 rounded-3 text-start justify-content-start d-flex align-items-center gap-2 role-btn"
                @click="quickLogin('Trabajador')"
              >
                <span class="role-icon-pill bg-secondary text-white">
                  <i class="bi bi-person-workspace"></i>
                </span>
                <div>
                  <div class="fw-bold fs-7">Rol Trabajador</div>
                  <div class="text-muted" style="font-size: 0.72rem;">Lcda. Mendoza</div>
                </div>
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>

    <!-- Modal para solicitar acceso (nuevo usuario) -->
    <BaseModal
      v-if="modalRegistroAbierto"
      title="Solicitar Acceso al Sistema"
      subtitle="Completa tus datos. El Administrador revisará tu solicitud y te asignará un rol."
      icon="bi-person-plus-fill"
      badge-text="Nuevo Usuario"
      badge-variant="primary"
      @close="modalRegistroAbierto = false"
    >
      <form class="d-flex flex-column gap-3" @submit.prevent="enviarSolicitud">
        <div class="row g-3">
          <div class="col-md-6">
            <label class="form-label text-secondary fw-semibold fs-7 mb-1">Nombre completo <span class="text-danger">*</span></label>
            <input v-model="registroForm.nombre" type="text" class="form-control" placeholder="Ej: Lcda. Ana Pérez" required />
          </div>
          <div class="col-md-6">
            <label class="form-label text-secondary fw-semibold fs-7 mb-1">Cédula <span class="text-danger">*</span></label>
            <input v-model="registroForm.cedula" type="text" class="form-control" placeholder="Ej: V-12345678" required />
          </div>
          <div class="col-12">
            <label class="form-label text-secondary fw-semibold fs-7 mb-1">Correo institucional <span class="text-danger">*</span></label>
            <input v-model="registroForm.email" type="email" class="form-control" placeholder="nombre@iremujer.gob.ve" required />
          </div>
          <div class="col-md-6">
            <label class="form-label text-secondary fw-semibold fs-7 mb-1">Cargo</label>
            <input v-model="registroForm.cargo" type="text" class="form-control" placeholder="Opcional" />
          </div>
          <div class="col-md-6">
            <label class="form-label text-secondary fw-semibold fs-7 mb-1">Unidad / Departamento</label>
            <input v-model="registroForm.departamento" type="text" class="form-control" placeholder="Opcional" />
          </div>
          <div class="col-12">
            <label class="form-label text-secondary fw-semibold fs-7 mb-1">Contraseña deseada <span class="text-danger">*</span></label>
            <input v-model="registroForm.password" type="password" class="form-control" placeholder="Mínimo 6 caracteres" minlength="6" required />
          </div>
        </div>
      </form>

      <template #footer>
        <div class="d-flex flex-wrap justify-content-end gap-2 w-100">
          <button type="button" class="btn btn-secondary-soft px-3" @click="modalRegistroAbierto = false">Cancelar</button>
          <button type="button" class="btn btn-primary-gradient px-4" :disabled="enviandoSolicitud" @click="enviarSolicitud">
            <span v-if="enviandoSolicitud" class="spinner-border spinner-border-sm"></span>
            <i v-else class="bi bi-send-fill"></i> Enviar Solicitud
          </button>
        </div>
      </template>
    </BaseModal>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/authStore';
import { useToastStore } from '@/stores/toastStore';
import { authService } from '@/services/authService';
import BaseModal from '@/components/common/BaseModal.vue';

const route = useRoute();
const router = useRouter();
const authStore = useAuthStore();
const toastStore = useToastStore();

const demoModeEnabled = import.meta.env.VITE_DEMO_MODE !== 'false';

const modalRegistroAbierto = ref(false);
const enviandoSolicitud = ref(false);
const registroForm = ref({
  nombre: '',
  cedula: '',
  email: '',
  cargo: '',
  departamento: '',
  password: ''
});

const abrirSolicitudAcceso = () => {
  registroForm.value = { nombre: '', cedula: '', email: '', cargo: '', departamento: '', password: '' };
  modalRegistroAbierto.value = true;
};

const enviarSolicitud = async () => {
  enviandoSolicitud.value = true;
  try {
    const res = await authService.register(registroForm.value);
    toastStore.success('Solicitud Enviada', res.message || 'Espera la aprobación del Administrador.');
    modalRegistroAbierto.value = false;
  } catch (err) {
    toastStore.error('No se pudo enviar', err.message || 'Verifica los datos ingresados.');
  } finally {
    enviandoSolicitud.value = false;
  }
};

const identifier = ref('admin@iremujer.gob.ve');
const password = ref('123456');
const showPassword = ref(false);
const rememberMe = ref(true);

const getPostLoginDestination = () => {
  const redirect = typeof route.query.redirect === 'string' ? route.query.redirect : '';
  return redirect && redirect.startsWith('/') ? redirect : { name: 'Dashboard' };
};

const handleLogin = async () => {
  const result = await authStore.login(identifier.value, password.value, rememberMe.value);
  if (result.success) {
    toastStore.success('Bienvenida/o', `Has ingresado como ${result.user.nombre} (${result.user.rol})`);
    router.push(getPostLoginDestination());
  } else {
    toastStore.error('Error de Autenticación', result.error || 'Verifica tu usuario y contraseña.');
  }
};

const quickLogin = async (role) => {
  try {
    const user = await authStore.switchUserByRole(role);
    toastStore.info('Modo Demostración Activo', `Sesión iniciada con perfil: ${user.nombre} (${user.rol})`);
    router.push(getPostLoginDestination());
  } catch (err) {
    toastStore.error('Acceso Demo No Disponible', err.message);
  }
};

const showForgotNotice = () => {
  toastStore.info(
    'Recuperación de Contraseña',
    'Comunícate con la Dirección de Planificación e Informática de Iremujer para restablecer tu contraseña.'
  );
};
</script>
