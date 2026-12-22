<template>
  <div class="consolidados-view">
    <!-- Header -->
    <div class="pastel-header p-4 rounded-4 mb-4 border">
      <div class="d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
        <div>
          <span class="badge bg-primary-subtle text-primary border border-primary-subtle fw-bold px-3 py-1 rounded-pill fs-8 mb-2">
            Informes y Estadísticas Oficiales
          </span>
          <h2 class="fw-extrabold text-dark mb-1">Consolidados Periódicos de Iremujer</h2>
          <p class="text-secondary mb-0 fs-7">
            Generación de cuadros de mando consolidados para gobernación, despachos y rendición de cuentas institucional.
          </p>
        </div>

        <!-- Botones Imprimir / Exportar Excel / Exportar PDF -->
        <div class="d-flex align-items-center gap-2">
          <button type="button" class="btn btn-outline-secondary bg-white px-3 py-2 rounded-4 fs-7" @click="imprimirReporte">
            <i class="bi bi-printer me-1"></i> Imprimir
          </button>
          <button type="button" class="btn btn-success-gradient px-3 py-2 rounded-4 fs-7" @click="exportarExcelConsolidado">
            <i class="bi bi-file-earmark-excel-fill me-1"></i> Exportar Excel
          </button>
          <button type="button" class="btn btn-pdf-export px-3 py-2 rounded-4 fs-7" @click="exportarPdf">
            <i class="bi bi-file-earmark-pdf-fill me-1"></i> Exportar PDF
          </button>
        </div>
      </div>
    </div>

    <!-- Filtros de Período -->
    <div class="card card-modern p-3 mb-4">
      <div class="row g-3 align-items-center">
        <!-- Selector de Tipo de Período -->
        <div class="col-md-4">
          <label class="form-label text-secondary fw-semibold fs-7 mb-1">Tipo de Consolidado</label>
          <div class="btn-group w-100" role="group">
            <button
              type="button"
              class="btn btn-sm"
              :class="periodoTipo === 'mensual' ? 'btn-primary text-white' : 'btn-outline-secondary bg-white text-dark'"
              @click="cambiarPeriodoTipo('mensual')"
            >
              Mensual
            </button>
            <button
              type="button"
              class="btn btn-sm"
              :class="periodoTipo === 'trimestral' ? 'btn-primary text-white' : 'btn-outline-secondary bg-white text-dark'"
              @click="cambiarPeriodoTipo('trimestral')"
            >
              Trimestral
            </button>
            <button
              type="button"
              class="btn btn-sm"
              :class="periodoTipo === 'semestral' ? 'btn-primary text-white' : 'btn-outline-secondary bg-white text-dark'"
              @click="cambiarPeriodoTipo('semestral')"
            >
              Semestral
            </button>
          </div>
        </div>

        <!-- Selector de Corte Específico -->
        <div class="col-md-4">
          <label class="form-label text-secondary fw-semibold fs-7 mb-1">
            Corte Seleccionado ({{ periodoTipoLabel }})
          </label>
          <select v-model="corteSeleccionado" class="form-select form-select-sm">
            <!-- OPCIONES MENSUALES (TODOS LOS MESES) -->
            <template v-if="periodoTipo === 'mensual'">
              <option value="TODOS">Todos los Meses del Año</option>
              <option v-for="m in MESES_ANIO" :key="m.key" :value="m.nombre">
                {{ m.nombre }} {{ anioSeleccionado }}
              </option>
            </template>

            <!-- OPCIONES TRIMESTRALES (I, II, III, IV) -->
            <template v-else-if="periodoTipo === 'trimestral'">
              <option value="TODOS">Todos los Trimestres (Año Completo)</option>
              <option value="T1">Trimestre I (Enero - Marzo {{ anioSeleccionado }})</option>
              <option value="T2">Trimestre II (Abril - Junio {{ anioSeleccionado }})</option>
              <option value="T3">Trimestre III (Julio - Septiembre {{ anioSeleccionado }})</option>
              <option value="T4">Trimestre IV (Octubre - Diciembre {{ anioSeleccionado }})</option>
            </template>

            <!-- OPCIONES SEMESTRALES (I y II) -->
            <template v-else-if="periodoTipo === 'semestral'">
              <option value="TODOS">Ambos Semestres (Año Completo)</option>
              <option value="S1">Semestre I (Enero - Junio {{ anioSeleccionado }})</option>
              <option value="S2">Semestre II (Julio - Diciembre {{ anioSeleccionado }})</option>
            </template>
          </select>
        </div>

        <!-- Filtro Territorial por Municipio -->
        <div class="col-md-4">
          <label class="form-label text-secondary fw-semibold fs-7 mb-1">Filtrar por Territorio</label>
          <select v-model="filtroMunicipio" class="form-select form-select-sm">
            <option value="">Todos los Municipios de Lara</option>
            <option v-for="mun in territorioStore.municipios" :key="mun.id" :value="mun.nombre">
              {{ mun.nombre }}
            </option>
          </select>
        </div>
      </div>
    </div>

    <!-- Tabla Consolidada por Programa -->
    <div class="card card-modern overflow-hidden mb-4">
      <div class="p-3 bg-light border-bottom d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-2">
        <div>
          <h6 class="fw-bold text-dark mb-0 fs-6">Resumen Consolidado por Programa y Actividad</h6>
          <span class="text-muted fs-8">
            Corte activo: <strong class="text-primary">{{ corteEtiquetaTexto }}</strong>
            <span v-if="filtroMunicipio"> &bull; Municipio: <strong class="text-dark">{{ filtroMunicipio }}</strong></span>
          </span>
        </div>
        <span class="badge bg-primary text-white rounded-pill px-3 py-2 fs-7 align-self-start align-self-sm-center">
          Total Beneficiarias: {{ totalConsolidado }}
        </span>
      </div>

      <div class="table-responsive">
        <table class="table-modern">
          <thead>
            <tr>
              <th style="min-width: 200px;">Programa Institucional</th>
              <th style="min-width: 280px;">Actividad Específica</th>
              <th class="text-center">Jornadas</th>
              <th class="text-center">Total Beneficiarias</th>
              <th class="text-center">Físico Entregado</th>
              <th class="text-center">Pendiente</th>
              <th class="text-center">% Cumplimiento</th>
            </tr>
          </thead>
          <tbody>
            <template v-for="prog in territorioStore.programas" :key="prog.id">
              <tr v-for="(act, aIdx) in prog.actividades" :key="act.id">
                <!-- Columna Programa (Rowspan) -->
                <td v-if="aIdx === 0" :rowspan="prog.actividades.length" class="fw-bold bg-white text-dark align-top border-end">
                  <div class="d-flex align-items-center gap-2">
                    <i :class="['bi', prog.icono]" :style="{ color: prog.color }"></i>
                    <span>{{ prog.codigo }}</span>
                  </div>
                  <div class="text-muted fs-8 fw-normal mt-1">{{ prog.nombre }}</div>
                </td>

                <!-- Columna Actividad Específica (Solo Título, limpio sin descripción) -->
                <td class="fs-7 fw-semibold">
                  <router-link
                    :to="`/actividad/${encodeURIComponent(act.codigo)}`"
                    class="text-decoration-none text-dark d-block py-1 text-hover-primary"
                  >
                    {{ act.nombre }}
                  </router-link>
                </td>

                <!-- Jornadas / Conteo -->
                <td class="text-center fs-7">{{ getActStats(act.codigo).jornadas }}</td>

                <!-- Total Beneficiarias -->
                <td class="text-center fw-bold text-primary fs-7">{{ getActStats(act.codigo).beneficiarias }}</td>

                <!-- Físico Entregado -->
                <td class="text-center">
                  <span class="badge bg-success-subtle text-success fs-8">
                    {{ getActStats(act.codigo).entregados }}
                  </span>
                </td>

                <!-- Pendiente -->
                <td class="text-center">
                  <span class="badge bg-warning-subtle text-warning fs-8">
                    {{ getActStats(act.codigo).pendientes }}
                  </span>
                </td>

                <!-- Barra de Cumplimiento -->
                <td class="text-center">
                  <div class="d-flex align-items-center justify-content-center gap-2">
                    <div class="progress flex-grow-1" style="height: 6px; max-width: 80px;">
                      <div
                        class="progress-bar bg-primary"
                        :style="{ width: Math.min(getActStats(act.codigo).porcentaje, 100) + '%' }"
                      ></div>
                    </div>
                    <span class="fs-8 fw-semibold text-muted">
                      {{ getActStats(act.codigo).porcentaje }}%
                    </span>
                  </div>
                </td>
              </tr>
            </template>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue';
import { useReportesStore } from '@/stores/reportesStore';
import { useTerritorioStore } from '@/stores/territorioStore';
import { useMetasStore } from '@/stores/metasStore';
import { useExport } from '@/composables/useExport';
import { reportesService } from '@/services/reportesService';
import { MESES_ANIO, getAnioActual, getMesActualNombre } from '@/utils/constants';

const reportesStore = useReportesStore();
const territorioStore = useTerritorioStore();
const metasStore = useMetasStore();
const { exportToCsv, triggerPdfPrint } = useExport();

const anioSeleccionado = ref(getAnioActual());
const periodoTipo = ref('mensual');
const corteSeleccionado = ref(getMesActualNombre());
const filtroMunicipio = ref('');
const consolidadoServer = ref(null);

const cargarConsolidado = async () => {
  try {
    consolidadoServer.value = await reportesService.getConsolidados({
      anio: anioSeleccionado.value,
      tipo: periodoTipo.value,
      corte: corteSeleccionado.value,
      municipio: filtroMunicipio.value || undefined
    });
  } catch (e) {
    console.warn('[ConsolidadosView] Fallback local:', e.message);
  }
};

onMounted(cargarConsolidado);
watch([anioSeleccionado, periodoTipo, corteSeleccionado, filtroMunicipio, () => reportesStore.reportes.length], cargarConsolidado);

const periodoTipoLabel = computed(() => {
  if (periodoTipo.value === 'mensual') return 'Mes';
  if (periodoTipo.value === 'trimestral') return 'Trimestre I al IV';
  return 'Semestre I o II';
});

const corteEtiquetaTexto = computed(() => {
  if (corteSeleccionado.value === 'TODOS') return `Todo el Año ${anioSeleccionado.value}`;
  if (periodoTipo.value === 'trimestral') {
    const mapaTrimestres = {
      T1: 'Trimestre I (Ene - Mar)',
      T2: 'Trimestre II (Abr - Jun)',
      T3: 'Trimestre III (Jul - Sep)',
      T4: 'Trimestre IV (Oct - Dic)'
    };
    return mapaTrimestres[corteSeleccionado.value] || corteSeleccionado.value;
  }
  if (periodoTipo.value === 'semestral') {
    return corteSeleccionado.value === 'S1' ? 'Semestre I (Ene - Jun)' : 'Semestre II (Jul - Dic)';
  }
  return `Mes de ${corteSeleccionado.value} ${anioSeleccionado.value}`;
});

const cambiarPeriodoTipo = (nuevoTipo) => {
  periodoTipo.value = nuevoTipo;
  if (nuevoTipo === 'mensual') {
    corteSeleccionado.value = getMesActualNombre();
  } else if (nuevoTipo === 'trimestral') {
    corteSeleccionado.value = 'T4';
  } else if (nuevoTipo === 'semestral') {
    corteSeleccionado.value = 'S2';
  }
};

const statsServerMap = computed(() => {
  const map = new Map();
  for (const prog of consolidadoServer.value?.programas || []) {
    for (const act of prog.actividades || []) {
      map.set(act.codigo, act);
    }
  }
  return map;
});

const getActStats = (actCodigo) => {
  const srv = statsServerMap.value.get(actCodigo);
  if (srv) {
    return {
      jornadas: srv.jornadas,
      beneficiarias: srv.beneficiarias,
      entregados: srv.entregados,
      pendientes: srv.pendientes,
      metaPeriodo: srv.metaPeriodo,
      porcentaje: srv.porcentaje
    };
  }

  let reps = reportesStore.reportes.filter((r) => r.actividadCodigo === actCodigo);
  if (filtroMunicipio.value) {
    reps = reps.filter((r) => r.municipio === filtroMunicipio.value);
  }
  if (corteSeleccionado.value !== 'TODOS') {
    reps = reps.filter(
      (r) =>
        r.mes === corteSeleccionado.value ||
        r.trimestre === corteSeleccionado.value ||
        r.semestre === corteSeleccionado.value
    );
  }

  const jornadas = reps.length;
  const beneficiarias = reps.reduce((acc, c) => acc + (Number(c.totalBeneficiarios) || 0), 0);
  const entregados = reps.filter((r) => r.estado === 'ENTREGADO').length;
  const pendientes = reps.filter((r) => r.estado === 'PENDIENTE').length;
  const actObj = territorioStore.getActividadByCodigo(actCodigo);
  const ejecutado = actObj?.unidadMedidaMeta === 'JORNADAS' ? jornadas : beneficiarias;
  const metaPeriodo = metasStore.getMetaPorPeriodo(actCodigo, corteSeleccionado.value) || actObj?.metaAnual || 1;
  const porcentaje = Math.round((ejecutado / (metaPeriodo || 1)) * 100);

  return { jornadas, beneficiarias, entregados, pendientes, metaPeriodo, porcentaje };
};

const totalConsolidado = computed(() => {
  if (consolidadoServer.value?.totalConsolidado !== undefined) {
    return consolidadoServer.value.totalConsolidado;
  }
  return territorioStore.programas.reduce(
    (acc, prog) => acc + prog.actividades.reduce((s, a) => s + getActStats(a.codigo).beneficiarias, 0),
    0
  );
});

const imprimirReporte = () => {
  window.print();
};

const exportarExcelConsolidado = () => {
  const headers = [
    'Programa Codigo',
    'Programa Nombre',
    'Actividad Codigo',
    'Actividad Nombre',
    'Jornadas Realizadas',
    'Total Beneficiarias',
    'Entregados Fisico',
    'Pendientes Fisico',
    '% Cumplimiento'
  ];

  const rows = [];
  territorioStore.programas.forEach((prog) => {
    prog.actividades.forEach((act) => {
      const stats = getActStats(act.codigo);
      rows.push([
        prog.codigo,
        prog.nombre,
        act.codigo,
        act.nombre,
        stats.jornadas,
        stats.beneficiarias,
        stats.entregados,
        stats.pendientes,
        `${stats.porcentaje}%`
      ]);
    });
  });

  exportToCsv({
    filename: `IREMUJER_Consolidado_${corteSeleccionado.value}`,
    headers,
    rows
  });
};

const exportarPdf = () => {
  triggerPdfPrint('Exportación de Consolidado Institucional');
};
</script>
