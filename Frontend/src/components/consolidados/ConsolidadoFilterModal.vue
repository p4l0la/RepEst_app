<template>
  <BaseModal
    title="Configurar Reporte Consolidado"
    subtitle="Elige el período, territorio y las actividades específicas que deseas incluir en el reporte."
    icon="bi-sliders"
    badge-text="Filtros de Consolidado"
    badge-variant="primary"
    size="lg"
    scrollable
    @close="$emit('close')"
  >
    <!-- 1. TIPO DE CONSOLIDADO Y CORTE -->
    <div class="p-3 rounded-4 mb-3 bg-light border">
      <div class="d-flex align-items-center gap-2 mb-3">
        <i class="bi bi-calendar-range text-primary"></i>
        <h6 class="mb-0 fw-bold text-dark fs-7">1. Período y Corte Estadístico</h6>
      </div>

      <div class="row g-3">
        <div class="col-md-5">
          <label class="form-label text-secondary fw-semibold fs-8 mb-1">Tipo de Consolidado</label>
          <div class="btn-group w-100" role="group">
            <button
              type="button"
              class="btn btn-sm"
              :class="localTipo === 'mensual' ? 'btn-primary text-white' : 'btn-outline-secondary bg-white text-dark'"
              @click="cambiarTipo('mensual')"
            >
              Mensual
            </button>
            <button
              type="button"
              class="btn btn-sm"
              :class="localTipo === 'trimestral' ? 'btn-primary text-white' : 'btn-outline-secondary bg-white text-dark'"
              @click="cambiarTipo('trimestral')"
            >
              Trimestral
            </button>
            <button
              type="button"
              class="btn btn-sm"
              :class="localTipo === 'semestral' ? 'btn-primary text-white' : 'btn-outline-secondary bg-white text-dark'"
              @click="cambiarTipo('semestral')"
            >
              Semestral
            </button>
          </div>
        </div>

        <div class="col-md-7">
          <label class="form-label text-secondary fw-semibold fs-8 mb-1">
            Corte Seleccionado ({{ periodoTipoLabel }})
          </label>
          <select v-model="localCorte" class="form-select form-select-sm bg-white">
            <template v-if="localTipo === 'mensual'">
              <option value="TODOS">Todos los Meses del Año {{ anio }}</option>
              <option v-for="m in MESES_ANIO" :key="m.key" :value="m.nombre">
                {{ m.nombre }} {{ anio }}
              </option>
            </template>
            <template v-else-if="localTipo === 'trimestral'">
              <option value="TODOS">Todos los Trimestres (Año Completo)</option>
              <option value="T1">Trimestre I (Enero - Marzo {{ anio }})</option>
              <option value="T2">Trimestre II (Abril - Junio {{ anio }})</option>
              <option value="T3">Trimestre III (Julio - Septiembre {{ anio }})</option>
              <option value="T4">Trimestre IV (Octubre - Diciembre {{ anio }})</option>
            </template>
            <template v-else>
              <option value="TODOS">Ambos Semestres (Año Completo)</option>
              <option value="S1">Semestre I (Enero - Junio {{ anio }})</option>
              <option value="S2">Semestre II (Julio - Diciembre {{ anio }})</option>
            </template>
          </select>
        </div>
      </div>
    </div>

    <!-- 2. TERRITORIO -->
    <div class="p-3 rounded-4 mb-3 bg-light border">
      <div class="d-flex align-items-center gap-2 mb-2">
        <i class="bi bi-geo-alt-fill text-danger"></i>
        <h6 class="mb-0 fw-bold text-dark fs-7">2. Filtrar por Territorio</h6>
      </div>
      <select v-model="localMunicipio" class="form-select form-select-sm bg-white">
        <option value="">Todos los Municipios de Lara</option>
        <option v-for="mun in territorioStore.municipios" :key="mun.id" :value="mun.nombre">
          {{ mun.nombre }}
        </option>
      </select>
    </div>

    <!-- 3. SELECCIÓN DE ACTIVIDADES -->
    <div class="p-3 rounded-4 bg-white border">
      <div class="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
        <div class="d-flex align-items-center gap-2">
          <i class="bi bi-list-check text-success"></i>
          <h6 class="mb-0 fw-bold text-dark fs-7">
            3. Actividades a Incluir ({{ localActividades.length }} / {{ todasLasActividades.length }})
          </h6>
        </div>
        <div class="d-flex align-items-center gap-2">
          <button
            type="button"
            class="btn btn-sm btn-outline-primary py-0 px-2 fs-8"
            @click="seleccionarTodas"
          >
            Seleccionar todas
          </button>
          <button
            type="button"
            class="btn btn-sm btn-outline-secondary py-0 px-2 fs-8"
            @click="limpiarActividades"
          >
            Limpiar
          </button>
        </div>
      </div>

      <div class="d-flex flex-column gap-3">
        <div
          v-for="prog in territorioStore.programas"
          :key="prog.id"
          class="p-2 px-3 rounded-3 bg-light border"
        >
          <div class="form-check mb-2">
            <input
              :id="`prog-check-${prog.id}`"
              type="checkbox"
              class="form-check-input"
              :checked="isProgramaCompleto(prog)"
              :indeterminate.prop="isProgramaParcial(prog)"
              @change="togglePrograma(prog)"
            />
            <label :for="`prog-check-${prog.id}`" class="form-check-label fw-bold fs-7 text-dark d-flex align-items-center gap-2">
              <i :class="['bi', prog.icono]" :style="{ color: prog.color }"></i>
              <span>{{ prog.codigo }}: {{ prog.nombre }}</span>
            </label>
          </div>

          <div class="row g-1 ps-4">
            <div v-for="act in prog.actividades" :key="act.codigo" class="col-md-6">
              <div class="form-check">
                <input
                  :id="`act-check-${act.id}`"
                  v-model="localActividades"
                  type="checkbox"
                  class="form-check-input"
                  :value="act.codigo"
                />
                <label :for="`act-check-${act.id}`" class="form-check-label fs-8 text-secondary">
                  {{ act.nombre }}
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <template #footer>
      <div class="d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center justify-content-between gap-2 w-100">
        <span class="text-muted fs-8">
          <i class="bi bi-info-circle me-1"></i>
          {{ localActividades.length === 0 ? 'Debes seleccionar al menos una actividad.' : `${localActividades.length} actividad(es) seleccionada(s).` }}
        </span>
        <div class="d-flex flex-wrap align-items-center justify-content-end gap-2">
          <button type="button" class="btn btn-secondary-soft px-3" @click="$emit('close')">
            Cancelar
          </button>
          <button
            type="button"
            class="btn btn-primary-gradient px-4"
            :disabled="localActividades.length === 0"
            @click="aplicar"
          >
            <i class="bi bi-check2-circle"></i> Aplicar Filtros
          </button>
        </div>
      </div>
    </template>
  </BaseModal>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useTerritorioStore } from '@/stores/territorioStore';
import { MESES_ANIO, getMesActualNombre } from '@/utils/constants';
import BaseModal from '@/components/common/BaseModal.vue';

const props = defineProps({
  anio: {
    type: Number,
    required: true
  },
  periodoTipo: {
    type: String,
    required: true
  },
  corteSeleccionado: {
    type: String,
    required: true
  },
  filtroMunicipio: {
    type: String,
    default: ''
  },
  actividadesSeleccionadas: {
    type: Array,
    required: true
  }
});

const emit = defineEmits(['close', 'apply']);

const territorioStore = useTerritorioStore();

const localTipo = ref(props.periodoTipo);
const localCorte = ref(props.corteSeleccionado);
const localMunicipio = ref(props.filtroMunicipio);
const localActividades = ref([...props.actividadesSeleccionadas]);

const todasLasActividades = computed(() => {
  return territorioStore.programas.flatMap((p) => p.actividades.map((a) => a.codigo));
});

const periodoTipoLabel = computed(() => {
  if (localTipo.value === 'mensual') return 'Mes';
  if (localTipo.value === 'trimestral') return 'Trimestre I al IV';
  return 'Semestre I o II';
});

const cambiarTipo = (nuevoTipo) => {
  localTipo.value = nuevoTipo;
  if (nuevoTipo === 'mensual') {
    localCorte.value = getMesActualNombre();
  } else if (nuevoTipo === 'trimestral') {
    localCorte.value = 'T4';
  } else {
    localCorte.value = 'S2';
  }
};

const seleccionarTodas = () => {
  localActividades.value = [...todasLasActividades.value];
};

const limpiarActividades = () => {
  localActividades.value = [];
};

const isProgramaCompleto = (prog) => {
  return prog.actividades.length > 0 && prog.actividades.every((a) => localActividades.value.includes(a.codigo));
};

const isProgramaParcial = (prog) => {
  const count = prog.actividades.filter((a) => localActividades.value.includes(a.codigo)).length;
  return count > 0 && count < prog.actividades.length;
};

const togglePrograma = (prog) => {
  const codigos = prog.actividades.map((a) => a.codigo);
  if (isProgramaCompleto(prog)) {
    localActividades.value = localActividades.value.filter((c) => !codigos.includes(c));
  } else {
    const merged = new Set([...localActividades.value, ...codigos]);
    localActividades.value = Array.from(merged);
  }
};

const aplicar = () => {
  if (localActividades.value.length === 0) return;
  emit('apply', {
    periodoTipo: localTipo.value,
    corteSeleccionado: localCorte.value,
    filtroMunicipio: localMunicipio.value,
    actividadesSeleccionadas: [...localActividades.value]
  });
  emit('close');
};
</script>
