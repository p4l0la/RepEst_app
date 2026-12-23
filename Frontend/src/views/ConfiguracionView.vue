<template>
  <div class="configuracion-view pb-5">
    <!-- ENCABEZADO INSTITUCIONAL -->
    <div class="pastel-header page-header p-4 rounded-4 mb-4 border bg-white shadow-sm">
      <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
        <div>
          <div class="d-flex flex-wrap align-items-center gap-2 mb-1">
            <span class="badge bg-primary text-white fw-bold px-3 py-1 rounded-pill fs-8">
              <i class="bi bi-gear-fill me-1"></i> Módulo de Configuración
            </span>
            <span class="badge bg-info-subtle text-info border border-info-subtle fw-semibold px-3 py-1 rounded-pill fs-8">
              Mes Activo: {{ mesActualNombre }}
            </span>
            <span class="badge bg-secondary-subtle text-secondary border fw-semibold px-2 py-1 rounded-pill fs-8">
              Año Fiscal {{ metasStore.anioFiscal }}
            </span>
          </div>
          <h2 class="fw-extrabold text-dark mb-1 tracking-tight">
            Programado Mensual por Actividad
          </h2>
          <p class="text-secondary mb-0 fs-7">
            Ajusta mes a mes la meta programada de cada actividad de los programas. Al modificarla, la meta de cada vista de actividad se actualizará automáticamente según el mes actual.
          </p>
        </div>

        <div class="page-header-actions d-print-none">
          <button
            type="button"
            class="btn btn-outline-secondary btn-sm px-3 py-2 rounded-3"
            title="Restablecer metas oficiales iniciales"
            @click="confirmarRestablecer"
          >
            <i class="bi bi-arrow-counterclockwise"></i> Restablecer
          </button>
          <button
            type="button"
            class="btn btn-primary-gradient px-4 py-2 rounded-3 fw-bold shadow-sm"
            @click="guardarCambios"
          >
            <i class="bi bi-check2-circle"></i> Guardar Metas
          </button>
        </div>
      </div>
    </div>

    <!-- BARRA DE NAVEGACIÓN Y FILTRO POR PROGRAMAS -->
    <div class="card card-modern p-3 mb-4 shadow-sm">
      <div class="d-flex flex-column flex-lg-row align-items-lg-center justify-content-between gap-3">
        <!-- Dropdown de Selección de Programa -->
        <div class="d-flex flex-column flex-sm-row align-items-sm-center gap-2 flex-grow-1 w-100" style="max-width: 560px;">
          <label class="form-label mb-0 text-secondary fw-bold fs-7 text-nowrap d-flex align-items-center gap-1">
            <i class="bi bi-funnel-fill text-primary"></i> Filtrar Programa:
          </label>
          <div class="input-group flex-grow-1">
            <span class="input-group-text bg-light border-end-0 text-muted">
              <i class="bi bi-folder2-open"></i>
            </span>
            <select
              v-model="programaFiltro"
              class="form-select form-select-sm bg-white fw-semibold border-start-0 ps-1"
            >
              <option value="TODOS">
                Todos los Programas ({{ totalActividadesGlobal }} actividades)
              </option>
              <option
                v-for="prog in territorioStore.programas"
                :key="prog.id"
                :value="prog.id"
              >
                {{ prog.codigo }} — {{ prog.nombre }} ({{ prog.actividades.length }} actividades)
              </option>
            </select>
          </div>
          <button
            v-if="programaFiltro !== 'TODOS'"
            type="button"
            class="btn btn-sm btn-outline-secondary text-nowrap"
            title="Ver todos los programas"
            @click="programaFiltro = 'TODOS'"
          >
            <i class="bi bi-x-lg"></i>
          </button>
        </div>

        <!-- Buscador de Actividades -->
        <div class="input-group w-100" style="max-width: 320px;">
          <span class="input-group-text bg-white border-end-0 text-muted">
            <i class="bi bi-search"></i>
          </span>
          <input
            v-model="busquedaTexto"
            type="text"
            class="form-control form-control-sm border-start-0 ps-0"
            placeholder="Buscar por actividad o código..."
          />
        </div>
      </div>
    </div>

    <!-- LISTADO DE TODOS LOS PROGRAMAS Y TODAS SUS ACTIVIDADES -->
    <div class="d-flex flex-column gap-4">
      <div
        v-for="prog in programasVisibles"
        :key="prog.id"
        class="card card-modern border shadow-sm overflow-hidden"
      >
        <!-- ENCABEZADO DEL PROGRAMA -->
        <div
          class="p-3 d-flex flex-wrap align-items-center justify-content-between gap-2 border-bottom"
          style="background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);"
        >
          <div class="d-flex align-items-center gap-3 min-w-0">
            <div
              class="rounded-circle d-flex align-items-center justify-content-center shadow-sm flex-shrink-0"
              :style="{ width: '42px', height: '42px', backgroundColor: prog.color + '20', color: prog.color }"
            >
              <i :class="['bi', prog.icono, 'fs-5']"></i>
            </div>
            <div class="min-w-0">
              <div class="d-flex flex-wrap align-items-center gap-2">
                <span class="badge text-white fw-bold px-2 py-0 fs-8" :style="{ backgroundColor: prog.color }">
                  {{ prog.codigo }}
                </span>
                <span class="text-dark fw-bold fs-6">
                  {{ prog.nombre }}
                </span>
                <span class="badge bg-white text-secondary border fs-8">
                  {{ prog.actividades.length }} actividades
                </span>
              </div>
              <div class="text-secondary fs-8 mt-1">
                {{ prog.descripcion }}
              </div>
            </div>
          </div>

          <div class="d-none d-md-flex align-items-center gap-2">
            <span class="badge bg-white text-dark border px-3 py-2 fs-8 fw-bold">
              Meta Anual del Programa: <span class="text-primary fs-7">{{ calcularTotalPrograma(prog) }}</span>
            </span>
          </div>
        </div>

        <!-- LISTA DE TODAS LAS ACTIVIDADES DEL PROGRAMA -->
        <div class="p-3 d-flex flex-column gap-3 bg-white">
          <div
            v-for="act in getActividadesFiltradasPrograma(prog)"
            :key="act.codigo"
            class="actividad-row-box p-3 rounded-3 border"
          >
            <!-- Cabecera de la Actividad -->
            <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-2 mb-2">
              <div class="d-flex flex-wrap align-items-center gap-2">
                <span class="badge bg-secondary-subtle text-secondary border fw-bold fs-8">
                  {{ act.codigo }}
                </span>
                <h6 class="fw-bold text-dark mb-0 fs-7">
                  {{ act.nombre }}
                </h6>
              </div>

              <!-- Metas Resumen de la Actividad -->
              <div class="d-flex align-items-center gap-2 flex-wrap">
                <span class="badge bg-primary-subtle text-primary border border-primary-subtle fs-8">
                  Mes Actual ({{ mesActualNombre }}): <strong>{{ getValorMes(act.codigo, mesActualKey) }}</strong>
                </span>
                <span class="badge bg-light text-dark border fs-8">
                  Total Anual: <strong class="text-primary">{{ calcularTotalActividad(act.codigo) }}</strong>
                </span>

                <!-- Botones de ayuda rápida -->
                <button
                  type="button"
                  class="btn btn-sm btn-light border py-1 px-2 fs-8"
                  title="Copiar el valor de Enero a todos los meses"
                  @click="copiarPrimerMes(act.codigo)"
                >
                  <i class="bi bi-copy text-primary"></i> Copiar Ene a todos
                </button>
              </div>
            </div>

            <div class="text-muted fs-8 mb-3">
              {{ act.descripcionResumida || act.descripcionCompleta }}
            </div>

            <!-- COMPONENTE: PROGRAMADO MENSUAL (DISEÑO IDÉNTICO A LA IMAGEN) -->
            <div class="programado-mensual-wrapper">
              <!-- Encabezado con flecha y título del grupo -->
              <div
                class="programado-header d-flex align-items-center gap-1 cursor-pointer"
                @click="toggleColapso(act.codigo)"
              >
                <span class="btn-toggle-arrow">
                  <i :class="colapsados[act.codigo] ? 'bi bi-caret-down-fill' : 'bi bi-caret-up-fill'"></i>
                </span>
                <span class="fw-bold fs-8 text-dark text-uppercase">Programado Mensual</span>
              </div>

              <div
                class="smooth-collapse"
                :class="{ 'is-open': !colapsados[act.codigo] }"
                :aria-hidden="Boolean(colapsados[act.codigo])"
              >
                <div class="smooth-collapse-inner">
                  <!-- Pestaña Programado / Reprogramado -->
                  <div class="programado-tab-bar">
                    <div class="programado-tab">
                      Programado / Reprogramado
                    </div>
                  </div>

                  <!-- Caja gris con los 12 meses en una sola fila horizontal -->
                  <div class="programado-box">
                    <div v-if="formularioMetas[act.codigo]" class="meses-horizontal-strip">
                      <div
                        v-for="mes in MESES_ANIO"
                        :key="mes.key"
                        class="mes-item-col"
                        :class="{ 'is-current-month': mes.key === mesActualKey }"
                      >
                        <label class="mes-label" :title="`${mes.nombre} (${mes.trimestre})`">
                          {{ mes.abrev }}:
                        </label>
                        <input
                          v-model.number="formularioMetas[act.codigo][mes.key]"
                          type="number"
                          min="0"
                          class="mes-input"
                          :tabindex="colapsados[act.codigo] ? -1 : 0"
                          @input="onInputChange(act.codigo)"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div
            v-if="getActividadesFiltradasPrograma(prog).length === 0"
            class="text-center py-3 text-muted fs-8"
          >
            No hay actividades que coincidan con la búsqueda en este programa.
          </div>
        </div>
      </div>
    </div>

    <!-- BOTÓN INFERIOR DE GUARDAR -->
    <div class="d-flex flex-column flex-sm-row align-items-stretch align-items-sm-center justify-content-between gap-3 p-3 mt-4 bg-white border rounded-4 shadow-sm d-print-none">
      <div class="text-secondary fs-7">
        <i class="bi bi-info-circle me-1 text-primary"></i>
        Las metas modificadas se actualizan al instante en el progreso de la vista de cada actividad según el mes activo (<strong>{{ mesActualNombre }}</strong>).
      </div>
      <button
        type="button"
        class="btn btn-primary-gradient px-4 py-2 rounded-3 fw-bold shadow-sm flex-shrink-0"
        @click="guardarCambios"
      >
        <i class="bi bi-check2-circle"></i> Guardar Metas
      </button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { useTerritorioStore } from '@/stores/territorioStore';
import { useMetasStore, MESES_ANIO, getMesActualKey, getMesActualNombre } from '@/stores/metasStore';
import { useToastStore } from '@/stores/toastStore';
import { useNotificationModalStore } from '@/stores/notificationModalStore';

const territorioStore = useTerritorioStore();
const metasStore = useMetasStore();
const toastStore = useToastStore();
const modalStore = useNotificationModalStore();

const programaFiltro = ref('TODOS');
const busquedaTexto = ref('');
const colapsados = ref({});

const mesActualKey = getMesActualKey();
const mesActualNombre = getMesActualNombre();

// Formulario local reactivo con copia editable de todas las metas inicializado síncronamente
const inicializarFormulario = () => {
  const copia = {};
  territorioStore.programas.forEach(prog => {
    prog.actividades.forEach(act => {
      copia[act.codigo] = { ...metasStore.getMetasActividad(act.codigo) };
    });
  });
  return copia;
};

const formularioMetas = ref(inicializarFormulario());

const cargarDatosFormulario = () => {
  formularioMetas.value = inicializarFormulario();
};

const hayCambiosSinGuardar = ref(false);

onMounted(() => {
  cargarDatosFormulario();
});

watch(
  () => metasStore.metas,
  () => {
    if (!hayCambiosSinGuardar.value) {
      cargarDatosFormulario();
    }
  },
  { deep: false }
);

const totalActividadesGlobal = computed(() => {
  return territorioStore.programas.reduce((acc, p) => acc + p.actividades.length, 0);
});

const programasVisibles = computed(() => {
  if (programaFiltro.value === 'TODOS') {
    return territorioStore.programas;
  }
  return territorioStore.programas.filter(p => p.id === programaFiltro.value);
});

const getActividadesFiltradasPrograma = (prog) => {
  if (!busquedaTexto.value.trim()) {
    return prog.actividades;
  }
  const q = busquedaTexto.value.toLowerCase();
  return prog.actividades.filter(act => 
    act.codigo.toLowerCase().includes(q) ||
    act.nombre.toLowerCase().includes(q) ||
    (act.descripcionResumida && act.descripcionResumida.toLowerCase().includes(q))
  );
};

const getValorMes = (codigo, mesKey) => {
  return formularioMetas.value[codigo]?.[mesKey] || 0;
};

const calcularTotalActividad = (codigo) => {
  const m = formularioMetas.value[codigo];
  if (!m) return 0;
  return Object.values(m).reduce((acc, curr) => acc + (Number(curr) || 0), 0);
};

const calcularTotalPrograma = (prog) => {
  return prog.actividades.reduce((acc, act) => acc + calcularTotalActividad(act.codigo), 0);
};

const toggleColapso = (codigo) => {
  colapsados.value[codigo] = !colapsados.value[codigo];
};

const onInputChange = (codigo) => {
  if (formularioMetas.value[codigo]) {
    hayCambiosSinGuardar.value = true;
  }
};

const copiarPrimerMes = (codigo) => {
  const m = formularioMetas.value[codigo];
  if (!m) return;
  const valEnero = Number(m.enero) || 0;
  MESES_ANIO.forEach((mes) => {
    m[mes.key] = valEnero;
  });
  hayCambiosSinGuardar.value = true;
  toastStore.info('Meses Actualizados', `Se copió ${valEnero} a todos los meses de ${codigo}. Haz clic en "Guardar Metas" para confirmar.`);
};

const guardarCambios = async () => {
  // Validación de valores no negativos
  for (const [cod, mesesObj] of Object.entries(formularioMetas.value)) {
    for (const [mesKey, val] of Object.entries(mesesObj)) {
      if (isNaN(Number(val)) || Number(val) < 0) {
        modalStore.showWarning({
          title: 'Meta Mensual Inválida',
          message: `El valor de meta para la actividad ${cod} en el mes de ${mesKey} no puede ser negativo ni inválido.`
        });
        return;
      }
    }
  }
  await metasStore.guardarTodasLasMetas(formularioMetas.value);
  hayCambiosSinGuardar.value = false;
};

const confirmarRestablecer = () => {
  modalStore.confirmDelete({
    title: '¿Restablecer Metas Oficiales?',
    message: 'Esta acción restablecerá las metas mensuales de todas las actividades de todos los programas a sus valores oficiales estándar.',
    confirmText: 'Sí, Restablecer',
    onConfirm: async () => {
      await metasStore.restablecerValoresOficiales();
      hayCambiosSinGuardar.value = false;
      cargarDatosFormulario();
    }
  });
};
</script>

<style scoped>
.programado-mensual-wrapper {
  background: #fdfdfe;
  border: 1px solid #e2e8f0;
  border-radius: 6px;
  padding: 10px 14px;
}

.programado-header {
  margin-bottom: 6px;
  user-select: none;
}

.btn-toggle-arrow {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 17px;
  height: 17px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  border-radius: 3px;
  font-size: 0.65rem;
  color: #475569;
}

.programado-tab-bar {
  margin-bottom: -1px;
  position: relative;
  z-index: 2;
}

.programado-tab {
  display: inline-block;
  background: #ebeef3;
  border: 1px solid #cdd5df;
  border-bottom: 1px solid #ebeef3;
  border-top-left-radius: 5px;
  border-top-right-radius: 5px;
  padding: 3px 12px;
  font-size: 0.78rem;
  font-weight: 700;
  color: #1e293b;
}

.programado-box {
  background: #ebeef3;
  border: 1px solid #cdd5df;
  border-radius: 0 5px 5px 5px;
  padding: 10px 14px;
}

.meses-horizontal-strip {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 8px;
  width: 100%;
  overflow-x: auto;
  padding-bottom: 4px;
  scroll-snap-type: x proximity;
  -webkit-overflow-scrolling: touch;
}

.mes-item-col {
  display: flex;
  flex-direction: column;
  flex: 1 1 0;
  min-width: 52px;
  scroll-snap-align: start;
}

@media (max-width: 575.98px) {
  .programado-mensual-wrapper {
    padding: 8px 10px;
  }
  .programado-box {
    padding: 8px 10px;
  }
  .meses-horizontal-strip {
    gap: 6px;
  }
  .mes-item-col {
    min-width: 50px;
  }
}

.mes-label {
  font-size: 0.78rem;
  font-weight: 700;
  color: #1e293b;
  margin-bottom: 3px;
}

.mes-item-col.is-current-month .mes-label {
  color: #0284c7;
}

.mes-input {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-bottom: 2.5px solid #0099ff;
  border-radius: 2px;
  padding: 3px 6px;
  font-size: 0.85rem;
  font-weight: 600;
  color: #0f172a;
  width: 100%;
  box-shadow: inset 0 1px 2px rgba(0, 0, 0, 0.04);
  transition: all 0.15s ease-in-out;
}

.mes-input:focus {
  outline: none;
  border-color: #0284c7;
  border-bottom: 2.5px solid #0284c7;
  background: #ffffff;
  box-shadow: 0 0 0 2px rgba(2, 132, 199, 0.25);
}

.mes-item-col.is-current-month .mes-input {
  border-bottom: 3px solid #0284c7;
  background-color: #f0f9ff;
}

.actividad-row-box {
  background-color: #ffffff;
  transition: box-shadow 0.2s ease;
}

.actividad-row-box:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.04);
}
</style>
