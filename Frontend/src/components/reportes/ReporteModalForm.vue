<template>
  <BaseModal
    :title="modalTitle"
    :subtitle="modalSubtitle"
    :icon="modalIcon"
    :badge-text="actividadCodigo"
    badge-variant="primary"
    size="lg"
    scrollable
    @close="$emit('close')"
  >
    <template #header-badge>
      <span v-if="reporteParaEditar?.id" class="badge bg-secondary-subtle text-secondary fw-bold px-2 py-1 rounded-pill fs-8">
        {{ reporteParaEditar.id }}
      </span>
    </template>

    <!-- MODO SOLO LECTURA (OBSERVAR INFORMACIÓN SIN EDITAR) -->
    <div v-if="soloLectura">
      <!-- SECCIÓN 1: DATOS GENERALES Y RESPONSABLES -->
      <div class="p-3 rounded-4 mb-3 bg-light border">
        <div class="d-flex align-items-center gap-2 mb-3">
          <i class="bi bi-calendar-event-fill text-primary fs-5"></i>
          <h6 class="mb-0 fw-bold text-dark fs-6">1. Datos Generales de la Jornada</h6>
        </div>
        <div class="row g-3">
          <div class="col-md-6">
            <div class="text-secondary fs-8 fw-semibold mb-1">Fecha de la Actividad</div>
            <div class="p-2 bg-white rounded-3 border fw-semibold text-dark fs-7 d-flex align-items-center gap-2">
              <i class="bi bi-calendar3 text-muted"></i>
              <span>{{ formatDate(formData.fecha) }}</span>
              <span v-if="reporteParaEditar?.mes || reporteParaEditar?.trimestre" class="badge bg-light text-secondary border ms-auto fs-8">
                {{ reporteParaEditar?.mes }} {{ reporteParaEditar?.trimestre ? '• ' + reporteParaEditar.trimestre : '' }}
              </span>
            </div>
          </div>
          <div class="col-md-6">
            <div class="text-secondary fs-8 fw-semibold mb-1">Responsable(s)</div>
            <div class="p-2 bg-white rounded-3 border fw-semibold text-dark fs-7 d-flex align-items-center gap-2">
              <i class="bi bi-person-fill text-muted"></i>
              <span>{{ formData.responsable || 'Sin asignar' }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- SECCIÓN 2: TERRITORIALIDAD Y UBICACIÓN FÍSICA -->
      <div class="p-3 rounded-4 mb-3 bg-light border">
        <div class="d-flex align-items-center gap-2 mb-3">
          <i class="bi bi-geo-alt-fill text-danger fs-5"></i>
          <h6 class="mb-0 fw-bold text-dark fs-6">2. Territorialidad y Ubicación Física</h6>
        </div>
        <div class="row g-3">
          <div class="col-md-4">
            <div class="text-secondary fs-8 fw-semibold mb-1">Municipio</div>
            <div class="p-2 bg-white rounded-3 border fw-semibold text-dark fs-7">
              {{ formData.municipio || 'No especificado' }}
            </div>
          </div>
          <div class="col-md-4">
            <div class="text-secondary fs-8 fw-semibold mb-1">Parroquia</div>
            <div class="p-2 bg-white rounded-3 border fw-semibold text-dark fs-7">
              {{ formData.parroquia || 'No especificada' }}
            </div>
          </div>
          <div class="col-md-4">
            <div class="text-secondary fs-8 fw-semibold mb-1">Comuna</div>
            <div class="p-2 bg-white rounded-3 border fw-semibold text-dark fs-7">
              {{ formData.comuna || 'Sin Comuna Asignada' }}
            </div>
          </div>
          <div class="col-12">
            <div class="text-secondary fs-8 fw-semibold mb-1">Dirección o Lugar</div>
            <div class="p-2 bg-white rounded-3 border text-dark fs-7 d-flex align-items-center gap-2">
              <i class="bi bi-pin-map-fill text-danger"></i>
              <span class="fw-semibold">{{ formData.direccionLugar || 'No especificada' }}</span>
            </div>
          </div>
        </div>
      </div>

      <!-- SECCIÓN 3: DESCRIPCIÓN DE LA ACTIVIDAD -->
      <div class="p-3 rounded-4 mb-3 bg-white border shadow-sm">
        <div class="d-flex align-items-center gap-2 mb-2">
          <i class="bi bi-card-text text-primary fs-5"></i>
          <h6 class="mb-0 fw-bold text-dark fs-6">3. Descripción de la Actividad</h6>
        </div>
        <div class="p-3 bg-light rounded-3 border text-dark fs-7" style="white-space: pre-wrap; min-height: 60px;">
          {{ formData.descripcion || 'Sin descripción detallada.' }}
        </div>
      </div>

      <!-- SECCIÓN 4: MÉTRICAS Y ESTADO -->
      <div class="p-3 rounded-4 mb-4 bg-light border">
        <div class="d-flex align-items-center gap-2 mb-3">
          <i class="bi bi-people-fill text-primary fs-5"></i>
          <h6 class="mb-0 fw-bold text-dark fs-6">4. Métricas y Estado de Soporte</h6>
        </div>
        <div class="row g-3">
          <div class="col-md-6">
            <div class="text-secondary fs-8 fw-semibold mb-1">{{ labelTotalEjecutado }}</div>
            <div class="p-2 bg-white rounded-3 border d-flex align-items-center justify-content-between">
              <span class="fs-4 fw-bold text-primary">{{ formData.totalBeneficiarios }}</span>
              <span class="badge bg-primary-subtle text-primary border border-primary-subtle rounded-pill px-3 py-1 fs-8">
                Registrados
              </span>
            </div>
          </div>
          <div class="col-md-6">
            <div class="text-secondary fs-8 fw-semibold mb-1">Estado del Soporte Físico</div>
            <div class="p-2 bg-white rounded-3 border d-flex align-items-center justify-content-between">
              <span
                class="badge rounded-pill px-3 py-2 fs-7 fw-bold d-inline-flex align-items-center gap-2"
                :class="formData.estado === 'ENTREGADO' ? 'bg-success text-white' : 'bg-warning text-dark'"
              >
                <i :class="formData.estado === 'ENTREGADO' ? 'bi bi-check-circle-fill' : 'bi bi-clock-history'"></i>
                {{ formData.estado }}
              </span>
              <span v-if="formData.estado === 'ENTREGADO' && reporteParaEditar?.soporteFisicoFecha" class="text-muted fs-8">
                Recibido: {{ reporteParaEditar.soporteFisicoFecha }}
              </span>
            </div>
          </div>
          <div v-if="formData.observacionesCampo" class="col-12">
            <div class="text-secondary fs-8 fw-semibold mb-1">Observaciones Adicionales</div>
            <div class="p-2 bg-white rounded-3 border text-secondary fs-7">
              {{ formData.observacionesCampo }}
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- MODO EDICIÓN O CREACIÓN -->
    <div v-else>
      <form @submit.prevent="handleSubmit">
        <!-- SECCIÓN 1: DATOS GENERALES -->
        <div class="p-3 rounded-4 mb-4 bg-light border">
          <div class="d-flex align-items-center gap-2 mb-3">
            <i class="bi bi-calendar-event-fill text-primary fs-5"></i>
            <h6 class="mb-0 fw-bold text-dark fs-6">1. Datos Generales de la Jornada</h6>
          </div>

          <div class="row g-3">
            <div class="col-md-6">
              <label class="form-label text-secondary fw-semibold fs-7 mb-1">
                Fecha de la Actividad <span class="text-danger">*</span>
              </label>
              <div class="input-group">
                <span class="input-group-text bg-white border-end-0 text-muted">
                  <i class="bi bi-calendar3"></i>
                </span>
                <input
                  v-model="formData.fecha"
                  type="date"
                  class="form-control bg-white border-start-0"
                  required
                />
              </div>
            </div>

            <div class="col-md-6">
              <label class="form-label text-secondary fw-semibold fs-7 mb-1">
                Responsable(s) <span class="text-danger">*</span>
              </label>
              <div class="input-group">
                <span class="input-group-text bg-white border-end-0 text-muted">
                  <i class="bi bi-person-fill"></i>
                </span>
                <input
                  v-model="formData.responsable"
                  type="text"
                  class="form-control bg-white border-start-0"
                  placeholder="Ej: Lcda. María Mendoza, Abg. Carlos Silva"
                  required
                />
              </div>
              <div class="text-muted fs-8 mt-1">
                Escribe los nombres de los servidores públicos a cargo.
              </div>
            </div>
          </div>
        </div>

        <!-- SECCIÓN 2: TERRITORIALIDAD -->
        <div class="p-3 rounded-4 mb-4 bg-light border">
          <div class="d-flex align-items-center gap-2 mb-3">
            <i class="bi bi-geo-alt-fill text-danger fs-5"></i>
            <h6 class="mb-0 fw-bold text-dark fs-6">2. Territorialidad y Ubicación Física</h6>
          </div>

          <div class="row g-3">
            <div class="col-md-4">
              <label class="form-label text-secondary fw-semibold fs-7 mb-1">
                Municipio <span class="text-danger">*</span>
              </label>
              <SearchableSelect
                :model-value="formData.municipio"
                :options="territorioStore.municipios"
                label-key="nombre"
                value-key="nombre"
                placeholder="Escribe o selecciona municipio..."
                required
                @update:model-value="onMunicipioChange"
              />
            </div>

            <div class="col-md-4">
              <label class="form-label text-secondary fw-semibold fs-7 mb-1">
                Parroquia <span class="text-danger">*</span>
              </label>
              <SearchableSelect
                :model-value="formData.parroquia"
                :options="parroquiasDisponibles"
                label-key="nombre"
                value-key="nombre"
                placeholder="Escribe o selecciona parroquia..."
                disabled-placeholder="Selecciona primero un municipio"
                :disabled="!municipioValido"
                required
                @update:model-value="onParroquiaChange"
              />
            </div>

            <div class="col-md-4">
              <label class="form-label text-secondary fw-semibold fs-7 mb-1 d-flex justify-content-between align-items-center">
                <span>Comuna</span>
                <span class="badge bg-secondary-subtle text-secondary fs-8">Opcional</span>
              </label>
              <select
                v-model="formData.comuna"
                class="form-select bg-white"
                :disabled="!parroquiaValida"
              >
                <option value="">Sin comuna / No aplica</option>
                <option v-for="com in comunasDisponibles" :key="com" :value="com">
                  {{ com }}
                </option>
              </select>
            </div>

            <div class="col-12">
              <label class="form-label text-dark fw-bold fs-7 mb-1">
                Dirección o lugar <span class="text-danger">*</span>
              </label>
              <div class="input-group">
                <span class="input-group-text bg-white border-end-0 text-danger">
                  <i class="bi bi-pin-map-fill"></i>
                </span>
                <input
                  v-model="formData.direccionLugar"
                  type="text"
                  class="form-control bg-white border-start-0"
                  placeholder="Ej: Base de Misiones Guerrera Ana Soto, Cancha del Sector 3 o Sede Iremujer"
                  required
                />
              </div>
              <div class="text-muted fs-8 mt-1">
                Punto de referencia, institución, centro de salud o espacio comunitario exacto.
              </div>
            </div>
          </div>
        </div>

        <!-- SECCIÓN 3: DESCRIPCIÓN DE LA ACTIVIDAD -->
        <div class="p-3 rounded-4 mb-4 bg-white border shadow-sm">
          <div class="d-flex align-items-center gap-2 mb-2">
            <i class="bi bi-card-text text-primary fs-5"></i>
            <h6 class="mb-0 fw-bold text-dark fs-6">3. Descripción de la Actividad</h6>
          </div>
          <label class="form-label text-secondary fw-semibold fs-7 mb-1">
            Detalle y especificaciones de la actividad <span class="text-danger">*</span>
          </label>
          <textarea
            v-model="formData.descripcion"
            class="form-control bg-white"
            rows="3"
            placeholder="Escribe la descripción de la actividad, casos atendidos, temas abordados o acuerdos comunitarios..."
            required
          ></textarea>
        </div>

        <!-- SECCIÓN 4: MÉTRICAS Y ESTADO -->
        <div class="p-3 rounded-4 mb-4 bg-light border">
          <div class="d-flex align-items-center gap-2 mb-3">
            <i class="bi bi-people-fill text-primary fs-5"></i>
            <h6 class="mb-0 fw-bold text-dark fs-6">4. Métricas y Estado de Soporte</h6>
          </div>

          <div class="row g-3">
            <div class="col-md-6">
              <label class="form-label text-dark fw-bold fs-7 mb-1">
                {{ labelTotalEjecutado }} <span class="text-danger">*</span>
              </label>
              <div class="input-group">
                <span class="input-group-text bg-white text-primary fw-bold">
                  <i class="bi bi-people-fill"></i>
                </span>
                <input
                  v-model.number="formData.totalBeneficiarios"
                  type="number"
                  min="1"
                  class="form-control form-control-lg fw-bold text-primary bg-white"
                  required
                />
              </div>
            </div>

            <div class="col-md-6">
              <label class="form-label text-dark fw-bold fs-7 mb-1">
                Estado del Soporte Físico <span class="text-danger">*</span>
              </label>
              <div v-if="authStore.isAdmin && !esAtencionCiudadano" class="btn-group w-100" role="group">
                <button
                  type="button"
                  class="btn py-2 fw-bold d-flex align-items-center justify-content-center gap-2"
                  :class="formData.estado === 'PENDIENTE' ? 'btn-warning text-dark shadow-sm' : 'btn-outline-secondary bg-white text-dark'"
                  @click="formData.estado = 'PENDIENTE'"
                >
                  <i class="bi bi-clock-history"></i>
                  <span>Pendiente</span>
                </button>
                <button
                  type="button"
                  class="btn py-2 fw-bold d-flex align-items-center justify-content-center gap-2"
                  :class="formData.estado === 'ENTREGADO' ? 'btn-success text-white shadow-sm' : 'btn-outline-secondary bg-white text-dark'"
                  @click="formData.estado = 'ENTREGADO'"
                >
                  <i class="bi bi-check-circle-fill"></i>
                  <span>Entregado</span>
                </button>
              </div>
              <div v-else class="p-2 bg-white rounded-3 border d-flex align-items-center justify-content-between">
                <span
                  class="badge rounded-pill px-3 py-1 fs-7 fw-bold"
                  :class="esAtencionCiudadano ? 'bg-success text-white' : 'bg-warning text-dark'"
                >
                  {{ esAtencionCiudadano ? (esSoloAdmin ? 'ENTREGADO (Registro Admin)' : 'ENTREGADO (Digital Directo)') : formData.estado }}
                </span>
                <span class="text-muted fs-8">
                  {{ esAtencionCiudadano ? 'Sin soporte físico' : 'Solo Admin valida entrega' }}
                </span>
              </div>
              <div class="text-muted fs-8 mt-1">
                Estado actual: <span class="fw-bold" :class="formData.estado === 'ENTREGADO' ? 'text-success' : 'text-warning'">{{ formData.estado }}</span>
              </div>
            </div>

            <div class="col-12">
              <label class="form-label text-secondary fw-semibold fs-7 mb-1">Observaciones Adicionales</label>
              <input
                v-model="formData.observacionesCampo"
                type="text"
                class="form-control bg-white"
                placeholder="Opcional: novedades, observaciones de campo o requerimientos futuros"
              />
            </div>
          </div>
        </div>
      </form>
    </div>

    <!-- FOOTER DEL MODAL -->
    <template #footer>
      <div v-if="soloLectura" class="d-flex align-items-center justify-content-end w-100">
        <button
          type="button"
          class="btn btn-secondary px-4 rounded-3"
          @click="$emit('close')"
        >
          Cerrar
        </button>
      </div>
      <div v-else class="d-flex flex-wrap align-items-center justify-content-end gap-2 w-100">
        <button
          type="button"
          class="btn btn-secondary-soft px-4"
          @click="$emit('close')"
        >
          Cancelar
        </button>
        <button
          type="button"
          class="btn btn-primary-gradient px-4"
          @click="handleSubmit"
        >
          <i class="bi bi-check2-circle"></i>
          {{ isEditing ? 'Guardar Cambios' : 'Registrar Reporte' }}
        </button>
      </div>
    </template>
  </BaseModal>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useAuthStore } from '@/stores/authStore';
import { useTerritorioStore } from '@/stores/territorioStore';
import { useReportesStore } from '@/stores/reportesStore';
import { useNotificationModalStore } from '@/stores/notificationModalStore';
import { useFormValidation, validators } from '@/composables/useFormValidation';
import { formatDate } from '@/utils/formatters';
import { determinePeriodFromDate } from '@/utils/calculations';
import BaseModal from '@/components/common/BaseModal.vue';
import SearchableSelect from '@/components/common/SearchableSelect.vue';

const props = defineProps({
  actividadCodigo: {
    type: String,
    required: true
  },
  reporteParaEditar: {
    type: Object,
    default: null
  },
  soloLectura: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['close', 'saved']);

const authStore = useAuthStore();
const territorioStore = useTerritorioStore();
const reportesStore = useReportesStore();
const modalStore = useNotificationModalStore();
const { validateForm, firstError } = useFormValidation();

const isEditing = computed(() => Boolean(props.reporteParaEditar));

const actividadInfo = computed(() => territorioStore.getActividadByCodigo(props.actividadCodigo));

const esAtencionCiudadano = computed(() => {
  return (
    props.actividadCodigo === '010007' ||
    props.actividadCodigo.includes('ATENCIÓN AL CIUDADANO') ||
    actividadInfo.value?.requiereSoporteFisico === false
  );
});

const esSoloAdmin = computed(() => {
  return Boolean(actividadInfo.value?.esquemaDetalles?.soloAdmin);
});

const labelTotalEjecutado = computed(() => {
  const unidad = actividadInfo.value?.esquemaDetalles?.unidadMedidaTexto;
  if (unidad) {
    return `Total Ejecutado (${unidad})`;
  }
  if (esAtencionCiudadano.value) {
    return 'Total Ciudadanos Atendidos';
  }
  return 'Total Beneficiarias Directas';
});

const modalTitle = computed(() => {
  if (props.soloLectura) return 'Información del Reporte';
  return isEditing.value ? 'Editar Reporte Institucional' : 'Registrar Nuevo Reporte de Actividad';
});

const modalSubtitle = computed(() => {
  if (props.soloLectura) return 'Consulta oficial de los datos registrados (Solo lectura).';
  return 'El reporte se guardará en la actividad activa del módulo actual.';
});

const modalIcon = computed(() => {
  if (props.soloLectura) return 'bi-eye';
  return isEditing.value ? 'bi-pencil-square' : 'bi-journal-plus';
});

const todayLocal = () => new Date().toLocaleDateString('en-CA');

const formData = ref({
  fecha: todayLocal(),
  municipio: 'Iribarren (Barquisimeto)',
  parroquia: 'Concepción',
  comuna: '',
  direccionLugar: '',
  responsable: '',
  descripcion: '',
  totalBeneficiarios: 10,
  estado: 'PENDIENTE',
  observacionesCampo: ''
});

const municipioValido = computed(() => {
  return Boolean(territorioStore.findMunicipio(formData.value.municipio));
});

const parroquiasDisponibles = computed(() => {
  return territorioStore.getParroquiasByMunicipio(formData.value.municipio);
});

const parroquiaValida = computed(() => {
  return Boolean(territorioStore.findParroquia(formData.value.municipio, formData.value.parroquia));
});

const comunasDisponibles = computed(() => {
  return territorioStore.getComunasByParroquia(formData.value.municipio, formData.value.parroquia);
});

const onMunicipioChange = (nuevoMunicipio) => {
  const municipioAnterior = formData.value.municipio;
  formData.value.municipio = nuevoMunicipio || '';
  if (formData.value.municipio !== municipioAnterior) {
    formData.value.parroquia = '';
    formData.value.comuna = '';
  }
};

const onParroquiaChange = (nuevaParroquia) => {
  const parroquiaAnterior = formData.value.parroquia;
  formData.value.parroquia = nuevaParroquia || '';
  if (formData.value.parroquia !== parroquiaAnterior) {
    formData.value.comuna = '';
  }
};

onMounted(() => {
  if (props.reporteParaEditar) {
    const r = props.reporteParaEditar;
    const municipioEncontrado = territorioStore.findMunicipio(r.municipio);
    const parroquiaEncontrada = municipioEncontrado
      ? territorioStore.findParroquia(municipioEncontrado.nombre, r.parroquia)
      : null;
    formData.value = {
      fecha: r.fecha || todayLocal(),
      municipio: municipioEncontrado?.nombre || r.municipio || 'Iribarren (Barquisimeto)',
      parroquia: parroquiaEncontrada?.nombre || r.parroquia || 'Concepción',
      comuna: r.comuna && r.comuna !== 'Sin Comuna Asignada' ? r.comuna : '',
      direccionLugar: r.direccionLugar || '',
      responsable: r.responsablePrincipal || (Array.isArray(r.responsables) ? r.responsables.join(', ') : (r.responsable || '')),
      descripcion: r.descripcion || (r.detalles ? (r.detalles.observacion || r.detalles.tipoCaso || r.detalles.area || '') : ''),
      totalBeneficiarios: Number(r.totalBeneficiarios) || 1,
      estado: r.estado || 'PENDIENTE',
      observacionesCampo: r.observacionesCampo || ''
    };
  } else if (esAtencionCiudadano.value) {
    formData.value.estado = 'ENTREGADO';
    formData.value.direccionLugar = 'Sede Central Iremujer, Taquilla de Atención';
    formData.value.descripcion = 'Atención y orientación directa a ciudadana en taquilla institucional';
  }
});

const handleSubmit = async () => {
  // Validación declarativa limpia con useFormValidation
  const rules = {
    municipio: [
      validators.required('Por favor selecciona el municipio.'),
      (value) => (territorioStore.findMunicipio(value) ? null : 'Selecciona un municipio válido de la lista.')
    ],
    parroquia: [
      validators.required('Por favor selecciona la parroquia.'),
      (value) =>
        territorioStore.findParroquia(formData.value.municipio, value)
          ? null
          : 'Selecciona una parroquia válida que corresponda al municipio elegido.'
    ],
    responsable: [validators.required('Por favor escribe el nombre del servidor o responsable a cargo.')],
    direccionLugar: [validators.required('Por favor ingresa la dirección o lugar donde se ejecutó la actividad.')],
    descripcion: [validators.required('Por favor ingresa una breve descripción de la actividad.')],
    totalBeneficiarios: [
      validators.required('El total de beneficiarias es obligatorio.'),
      validators.minNumber(1, 'El total de beneficiarias o atendidos debe ser mayor a cero.')
    ]
  };

  const isValid = validateForm(formData.value, rules);
  if (!isValid) {
    modalStore.showWarning({
      title: 'Validación de Formulario',
      message: firstError.value || 'Por favor verifica los campos obligatorios del reporte.'
    });
    return;
  }

  const { mes, trimestre, semestre } = determinePeriodFromDate(formData.value.fecha);
  const responsableLimpio = formData.value.responsable.trim();
  const direccionLimpia = formData.value.direccionLugar.trim();
  const descripcionLimpia = formData.value.descripcion.trim();

  const actividadInfo = territorioStore.getActividadByCodigo(props.actividadCodigo);
  const territorioIds = territorioStore.resolveTerritorioIds(
    formData.value.municipio,
    formData.value.parroquia,
    formData.value.comuna
  );

  const payload = {
    ...formData.value,
    ...territorioIds,
    actividadId: actividadInfo?.id,
    programaId: actividadInfo?.programa?.id,
    responsablePrincipal: responsableLimpio,
    responsables: responsableLimpio.split(',').map((s) => s.trim()).filter(Boolean),
    direccionLugar: direccionLimpia,
    descripcion: descripcionLimpia,
    detalles: {
      observacion: descripcionLimpia,
      descripcion: descripcionLimpia,
      tipoCaso: descripcionLimpia,
      area: props.actividadCodigo
    },
    comuna: formData.value.comuna || 'Sin Comuna Asignada',
    actividadCodigo: props.actividadCodigo,
    mes,
    trimestre,
    semestre
  };

  try {
    if (isEditing.value) {
      await reportesStore.actualizarReporte(props.reporteParaEditar.id, payload);
    } else {
      await reportesStore.agregarReporte(payload);
    }

    emit('saved');
    emit('close');
  } catch {
    // El store ya muestra el toast de error; mantenemos el modal abierto para no perder los datos
  }
};
</script>
