<template>
  <div class="d-flex flex-column gap-4">
    <!-- 1. MI CUENTA (Modificar usuario/correo y contraseña) -->
    <div class="card card-modern border shadow-sm overflow-hidden">
      <div class="p-3 bg-light border-bottom d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div class="d-flex align-items-center gap-2">
          <i class="bi bi-person-gear text-primary fs-5 flex-shrink-0"></i>
          <div>
            <h6 class="fw-bold text-dark mb-0">Mi Cuenta</h6>
            <span class="text-muted fs-8">Modifica tu nombre, correo (usuario), cédula o contraseña.</span>
          </div>
        </div>
        <span class="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 fs-8">
          {{ authStore.userRole }}
        </span>
      </div>

      <form class="p-4 bg-white" @submit.prevent="guardarMiPerfil">
        <div class="row g-3">
          <div class="col-md-4">
            <label class="form-label text-secondary fw-semibold fs-7 mb-1">Nombre completo</label>
            <input v-model="miPerfil.nombre" type="text" class="form-control" required />
          </div>
          <div class="col-md-4">
            <label class="form-label text-secondary fw-semibold fs-7 mb-1">Usuario / Correo institucional</label>
            <input v-model="miPerfil.email" type="email" class="form-control" required />
          </div>
          <div class="col-md-4">
            <label class="form-label text-secondary fw-semibold fs-7 mb-1">Cédula</label>
            <input v-model="miPerfil.cedula" type="text" class="form-control" required />
          </div>

          <div class="col-12">
            <hr class="my-1" />
            <div class="text-muted fs-8 mb-2">
              Deja los campos de contraseña vacíos si solo deseas actualizar tus datos de usuario.
            </div>
          </div>

          <div class="col-md-4">
            <label class="form-label text-secondary fw-semibold fs-7 mb-1">Contraseña actual</label>
            <input v-model="miPerfil.passwordActual" type="password" class="form-control" placeholder="••••••••" />
          </div>
          <div class="col-md-4">
            <label class="form-label text-secondary fw-semibold fs-7 mb-1">Nueva contraseña</label>
            <input v-model="miPerfil.passwordNueva" type="password" class="form-control" placeholder="Mínimo 6 caracteres" />
          </div>
          <div class="col-md-4">
            <label class="form-label text-secondary fw-semibold fs-7 mb-1">Confirmar nueva contraseña</label>
            <input v-model="miPerfil.passwordConfirmar" type="password" class="form-control" placeholder="Repite la nueva clave" />
          </div>
        </div>

        <div class="d-flex flex-wrap justify-content-end gap-2 mt-4">
          <button type="submit" class="btn btn-primary-gradient px-4 rounded-3 fw-bold" :disabled="guardandoPerfil">
            <span v-if="guardandoPerfil" class="spinner-border spinner-border-sm me-2"></span>
            <i v-else class="bi bi-check2-circle me-1"></i>
            Guardar Mis Datos
          </button>
        </div>
      </form>
    </div>

    <!-- 2. SOLICITUDES DE ACCESO PENDIENTES -->
    <div v-if="authStore.isAdmin" class="card card-modern border shadow-sm overflow-hidden">
      <div class="p-3 bg-light border-bottom d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div class="d-flex align-items-center gap-2">
          <i class="bi bi-person-plus-fill text-warning fs-5 flex-shrink-0"></i>
          <div>
            <h6 class="fw-bold text-dark mb-0">Solicitudes de Acceso Pendientes</h6>
            <span class="text-muted fs-8">Acepta o rechaza nuevos usuarios y asígnales su rol correspondiente.</span>
          </div>
        </div>
        <span class="badge bg-warning text-dark rounded-pill px-3 py-1 fs-8 fw-bold">
          {{ solicitudesPendientes.length }} pendiente(s)
        </span>
      </div>

      <div class="p-3 bg-white">
        <div v-if="cargandoLista" class="text-center py-4 text-muted fs-7">
          <span class="spinner-border spinner-border-sm me-2"></span> Cargando solicitudes...
        </div>

        <div v-else-if="solicitudesPendientes.length === 0" class="text-center py-4 text-muted fs-7">
          <i class="bi bi-check-circle text-success fs-3 d-block mb-1"></i>
          No hay solicitudes de acceso pendientes por revisar.
        </div>

        <div v-else>
          <div ref="solicitudesTableRef" class="table-responsive">
            <table class="table-modern" aria-label="Solicitudes de acceso pendientes">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Cédula</th>
                  <th>Correo / Usuario</th>
                  <th>Cargo / Unidad</th>
                  <th style="min-width: 150px;">Rol a asignar</th>
                  <th class="text-end pe-3">Decisión</th>
                </tr>
              </thead>
              <tbody>
                <tr v-for="sol in solicitudesPaginadas" :key="sol.id">
                  <td class="fw-bold text-dark fs-7">{{ sol.nombre }}</td>
                  <td class="fs-7">{{ sol.cedula }}</td>
                  <td class="fs-7">{{ sol.email }}</td>
                  <td class="fs-8 text-secondary">{{ sol.cargo || sol.departamento || 'Sin especificar' }}</td>
                  <td>
                    <select v-model="rolesAsignados[sol.id]" class="form-select form-select-sm">
                      <option value="Trabajador">Trabajador</option>
                      <option value="Admin">Admin</option>
                    </select>
                  </td>
                  <td class="text-end pe-3">
                    <div class="d-inline-flex gap-1">
                      <button
                        type="button"
                        class="btn btn-sm btn-success rounded-3"
                        title="Aceptar solicitud"
                        @click="aprobar(sol)"
                      >
                        <i class="bi bi-check-lg"></i> Aceptar
                      </button>
                      <button
                        type="button"
                        class="btn btn-sm btn-outline-danger rounded-3"
                        title="Rechazar solicitud"
                        aria-label="Rechazar solicitud"
                        @click="rechazar(sol)"
                      >
                        <i class="bi bi-x-lg"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <TablePagination
            v-model:pagina-actual="paginaActualSolicitudes"
            :total-paginas="totalPaginasSolicitudes"
            :total-registros="totalSolicitudes"
            :indice-inicio="inicioSolicitudes"
            :indice-fin="finSolicitudes"
            etiqueta="solicitudes"
            aria-label="Navegación de solicitudes"
          />
        </div>
      </div>
    </div>

    <!-- 3. GESTIÓN DE USUARIOS REGISTRADOS -->
    <div v-if="authStore.isAdmin" class="card card-modern border shadow-sm overflow-hidden">
      <div class="p-3 bg-light border-bottom d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div class="d-flex align-items-center gap-2">
          <i class="bi bi-people-fill text-primary fs-5 flex-shrink-0"></i>
          <div>
            <h6 class="fw-bold text-dark mb-0">Usuarios del Sistema</h6>
            <span class="text-muted fs-8">Modifica el rol, usuario, estado o contraseña de cualquier cuenta aprobada.</span>
          </div>
        </div>
        <button type="button" class="btn btn-sm btn-outline-secondary rounded-3" @click="cargarUsuarios">
          <i class="bi bi-arrow-clockwise me-1"></i> Actualizar
        </button>
      </div>

      <div ref="usuariosTableRef" class="table-responsive">
        <table class="table-modern" aria-label="Usuarios registrados en el sistema">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Correo / Usuario</th>
              <th>Cédula</th>
              <th>Rol</th>
              <th>Estado</th>
              <th class="text-end pe-3">Acción</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="u in usuariosPaginados" :key="u.id">
              <td class="fw-bold text-dark fs-7">{{ u.nombre }}</td>
              <td class="fs-7">{{ u.email }}</td>
              <td class="fs-7">{{ u.cedula }}</td>
              <td>
                <span class="badge rounded-pill fs-8" :class="u.rol === 'Admin' ? 'bg-primary text-white' : 'bg-secondary-subtle text-secondary border'">
                  {{ u.rol }}
                </span>
              </td>
              <td>
                <span
                  class="badge rounded-pill fs-8"
                  :class="u.activo ? 'bg-success-subtle text-success' : 'bg-danger-subtle text-danger'"
                >
                  {{ u.activo ? 'Activo' : 'Inactivo' }}
                </span>
              </td>
              <td class="text-end pe-3">
                <button
                  type="button"
                  class="btn btn-sm btn-outline-primary rounded-3"
                  @click="abrirEdicionUsuario(u)"
                >
                  <i class="bi bi-pencil-square me-1"></i> Editar
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <TablePagination
        v-model:pagina-actual="paginaActualUsuarios"
        :total-paginas="totalPaginasUsuarios"
        :total-registros="totalUsuarios"
        :indice-inicio="inicioUsuarios"
        :indice-fin="finUsuarios"
        etiqueta="usuarios"
        aria-label="Navegación de usuarios"
      />
    </div>

    <!-- Modal para editar un usuario -->
    <BaseModal
      v-if="usuarioEditando"
      title="Editar Usuario"
      :subtitle="`Modificando cuenta de ${usuarioEditando.nombre}`"
      icon="bi-person-gear"
      badge-text="Administración"
      badge-variant="primary"
      @close="usuarioEditando = null"
    >
      <form class="d-flex flex-column gap-3" @submit.prevent="guardarEdicionUsuario">
        <div class="row g-3">
          <div class="col-md-6">
            <label class="form-label text-secondary fw-semibold fs-7 mb-1">Nombre completo</label>
            <input v-model="formEdit.nombre" type="text" class="form-control" required />
          </div>
          <div class="col-md-6">
            <label class="form-label text-secondary fw-semibold fs-7 mb-1">Cédula</label>
            <input v-model="formEdit.cedula" type="text" class="form-control" required />
          </div>
          <div class="col-md-12">
            <label class="form-label text-secondary fw-semibold fs-7 mb-1">Usuario / Correo institucional</label>
            <input v-model="formEdit.email" type="email" class="form-control" required />
          </div>
          <div class="col-md-6">
            <label class="form-label text-secondary fw-semibold fs-7 mb-1">Rol</label>
            <select v-model="formEdit.rol" class="form-select">
              <option value="Trabajador">Trabajador</option>
              <option value="Admin">Admin</option>
            </select>
          </div>
          <div class="col-md-6">
            <label class="form-label text-secondary fw-semibold fs-7 mb-1">Estado de la cuenta</label>
            <select v-model="formEdit.activo" class="form-select">
              <option :value="true">Activo</option>
              <option :value="false">Inactivo</option>
            </select>
          </div>
          <div class="col-12">
            <label class="form-label text-secondary fw-semibold fs-7 mb-1">Restablecer contraseña (opcional)</label>
            <input
              v-model="formEdit.passwordNueva"
              type="password"
              class="form-control"
              placeholder="Dejar en blanco para mantener la contraseña actual"
            />
          </div>
        </div>
      </form>

      <template #footer>
        <div class="d-flex flex-wrap justify-content-end gap-2 w-100">
          <button type="button" class="btn btn-secondary-soft px-3" @click="usuarioEditando = null">Cancelar</button>
          <button type="button" class="btn btn-primary-gradient px-4" @click="guardarEdicionUsuario">
            <i class="bi bi-check2-circle"></i> Guardar Cambios
          </button>
        </div>
      </template>
    </BaseModal>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue';
import { useAuthStore } from '@/stores/authStore';
import { useToastStore } from '@/stores/toastStore';
import { usuariosService } from '@/services/usuariosService';
import { usePagination } from '@/composables/usePagination';
import BaseModal from '@/components/common/BaseModal.vue';
import TablePagination from '@/components/common/TablePagination.vue';
import { STORAGE_KEYS } from '@/utils/constants';

const authStore = useAuthStore();
const toastStore = useToastStore();

const guardandoPerfil = ref(false);
const cargandoLista = ref(false);
const usuarios = ref([]);
const rolesAsignados = ref({});

const miPerfil = ref({
  nombre: authStore.currentUser?.nombre || '',
  email: authStore.currentUser?.email || '',
  cedula: authStore.currentUser?.cedula || '',
  passwordActual: '',
  passwordNueva: '',
  passwordConfirmar: ''
});

const usuarioEditando = ref(null);
const formEdit = ref({
  nombre: '',
  email: '',
  cedula: '',
  rol: 'Trabajador',
  activo: true,
  passwordNueva: ''
});

const solicitudesPendientes = computed(() => {
  return usuarios.value.filter((u) => u.estadoAprobacion === 'PENDIENTE');
});

const usuariosAprobados = computed(() => {
  return usuarios.value.filter((u) => u.estadoAprobacion !== 'PENDIENTE');
});

const {
  paginaActual: paginaActualSolicitudes,
  totalPaginas: totalPaginasSolicitudes,
  totalRegistros: totalSolicitudes,
  indiceInicio: inicioSolicitudes,
  indiceFin: finSolicitudes,
  itemsPaginados: solicitudesPaginadas
} = usePagination(solicitudesPendientes, 10);

const {
  paginaActual: paginaActualUsuarios,
  totalPaginas: totalPaginasUsuarios,
  totalRegistros: totalUsuarios,
  indiceInicio: inicioUsuarios,
  indiceFin: finUsuarios,
  itemsPaginados: usuariosPaginados
} = usePagination(usuariosAprobados, 10);

const solicitudesTableRef = ref(null);
const usuariosTableRef = ref(null);

watch(paginaActualSolicitudes, () => {
  if (solicitudesTableRef.value) solicitudesTableRef.value.scrollTop = 0;
});

watch(paginaActualUsuarios, () => {
  if (usuariosTableRef.value) usuariosTableRef.value.scrollTop = 0;
});

const cargarUsuarios = async () => {
  if (!authStore.isAdmin) return;
  cargandoLista.value = true;
  try {
    const res = await usuariosService.listarUsuarios();
    usuarios.value = res.usuarios || [];
    for (const u of usuarios.value) {
      if (!rolesAsignados.value[u.id]) {
        rolesAsignados.value[u.id] = u.rol || 'Trabajador';
      }
    }
  } catch (err) {
    toastStore.error('Error', err.message || 'No se pudo cargar la lista de usuarios.');
  } finally {
    cargandoLista.value = false;
  }
};

onMounted(cargarUsuarios);

const guardarMiPerfil = async () => {
  if (miPerfil.value.passwordNueva && miPerfil.value.passwordNueva !== miPerfil.value.passwordConfirmar) {
    toastStore.warning('Validación', 'La nueva contraseña y su confirmación no coinciden.');
    return;
  }

  guardandoPerfil.value = true;
  try {
    const payload = {
      nombre: miPerfil.value.nombre.trim(),
      email: miPerfil.value.email.trim(),
      cedula: miPerfil.value.cedula.trim()
    };
    if (miPerfil.value.passwordNueva) {
      payload.passwordActual = miPerfil.value.passwordActual;
      payload.passwordNueva = miPerfil.value.passwordNueva;
    }

    const res = await usuariosService.actualizarMiPerfil(payload);
    if (res?.user) {
      authStore.currentUser = { ...authStore.currentUser, ...res.user };
      localStorage.setItem(STORAGE_KEYS.ACTIVE_USER, JSON.stringify(authStore.currentUser));
    }
    miPerfil.value.passwordActual = '';
    miPerfil.value.passwordNueva = '';
    miPerfil.value.passwordConfirmar = '';
    toastStore.success('Perfil Actualizado', 'Tus datos de usuario se guardaron correctamente.');
    await cargarUsuarios();
  } catch (err) {
    toastStore.error('Error al Actualizar', err.message || 'No se pudo actualizar tu perfil.');
  } finally {
    guardandoPerfil.value = false;
  }
};

const aprobar = async (sol) => {
  const rol = rolesAsignados.value[sol.id] || 'Trabajador';
  try {
    await usuariosService.aprobarSolicitud(sol.id, rol);
    toastStore.success('Usuario Aprobado', `${sol.nombre} ahora tiene acceso con rol ${rol}.`);
    await cargarUsuarios();
  } catch (err) {
    toastStore.error('Error', err.message || 'No se pudo aprobar la solicitud.');
  }
};

const rechazar = async (sol) => {
  try {
    await usuariosService.rechazarSolicitud(sol.id);
    toastStore.info('Solicitud Rechazada', `Se rechazó el acceso para ${sol.nombre}.`);
    await cargarUsuarios();
  } catch (err) {
    toastStore.error('Error', err.message || 'No se pudo rechazar la solicitud.');
  }
};

const abrirEdicionUsuario = (u) => {
  usuarioEditando.value = u;
  formEdit.value = {
    nombre: u.nombre,
    email: u.email,
    cedula: u.cedula,
    rol: u.rol,
    activo: u.activo,
    passwordNueva: ''
  };
};

const guardarEdicionUsuario = async () => {
  if (!usuarioEditando.value) return;
  try {
    const payload = {
      nombre: formEdit.value.nombre.trim(),
      email: formEdit.value.email.trim(),
      cedula: formEdit.value.cedula.trim(),
      rol: formEdit.value.rol,
      activo: formEdit.value.activo
    };
    if (formEdit.value.passwordNueva) {
      payload.passwordNueva = formEdit.value.passwordNueva;
    }

    await usuariosService.actualizarUsuario(usuarioEditando.value.id, payload);
    toastStore.success('Usuario Actualizado', `Se actualizaron los datos de ${payload.nombre}.`);
    usuarioEditando.value = null;
    await cargarUsuarios();
  } catch (err) {
    toastStore.error('Error', err.message || 'No se pudo actualizar el usuario.');
  }
};
</script>
