<template>
  <div class="actividad-view">
    <!-- ENCABEZADO INSTITUCIONAL EXCLUSIVO PARA IMPRESIÓN/PDF -->
    <div class="d-none d-print-block mb-4 p-3 border-bottom">
      <div class="d-flex align-items-center justify-content-between mb-2">
        <div class="d-flex align-items-center gap-3">
          <div class="fw-bold fs-4 text-primary">IREMUJER</div>
          <div class="border-start ps-3">
            <div class="fw-bold fs-6 text-dark text-uppercase">Gobierno Bolivariano del Estado Lara</div>
            <div class="text-secondary fs-8">Instituto Regional de la Mujer &bull; Sistema Estadístico Institucional</div>
          </div>
        </div>
        <div class="text-end text-muted fs-8">
          <div>Fecha de Emisión: {{ new Date().toLocaleDateString('es-ES') }}</div>
          <div>Corte Oficial {{ reportesStore.filtroAnio || 2027 }}</div>
        </div>
      </div>
      <div class="mt-2 pt-2 border-top">
        <h4 class="fw-bold text-dark mb-0 text-uppercase">{{ currentPrograma?.codigo }}: {{ currentPrograma?.nombre }}</h4>
        <h5 class="fw-bold text-primary mb-1">{{ actividadCodigo }} &bull; {{ actividadActual?.nombre }}</h5>
        <div class="text-muted fs-8">{{ actividadActual?.descripcionResumida || actividadActual?.descripcion }}</div>
        <div v-if="filtrosExportacion" class="mt-2 text-dark fs-8 fw-semibold border-top pt-1">
          <span>Criterios del Reporte:</span>
          <span class="ms-1 text-secondary">
            Municipio: {{ filtrosExportacion.municipio }} &bull;
            Parroquia: {{ filtrosExportacion.parroquia }}
            <span v-if="filtrosExportacion.fechaDesde || filtrosExportacion.fechaHasta">
              &bull; Período: {{ filtrosExportacion.fechaDesde || 'Inicio' }} al {{ filtrosExportacion.fechaHasta || 'Actualidad' }}
            </span>
          </span>
        </div>
      </div>
    </div>

    <!-- Cabecera Modular -->
    <ActividadHeader
      :actividad="actividadActual"
      :programa="currentPrograma"
      :es-atencion-ciudadano="esSinSoporteFisico"
      :es-solo-admin="esSoloAdmin"
      @crear="abrirModalCrear"
      @exportar-pdf="abrirModalExportar"
    />

    <!-- Tarjetas KPI Modulares -->
    <ActividadKpis
      :kpis="kpis"
      :actividad="actividadActual"
      :es-atencion-ciudadano="esSinSoporteFisico"
    />

    <!-- Barra de Filtros en Píldora y Cascada -->
    <ActividadFilters
      :kpis="kpis"
      :es-atencion-ciudadano="esSinSoporteFisico"
    />

    <!-- Vista de Tabla Institucional Única (Paginada a 10 registros en pantalla) -->
    <ActividadTable
      :reportes="reportesParaTabla"
      :es-atencion-ciudadano="esSinSoporteFisico"
      :es-solo-admin="esSoloAdmin"
      @ver="abrirModalVer"
      @editar="abrirModalEditar"
      @eliminar="confirmarEliminar"
      @toggle-estado="handleBadgeClick"
      @crear="abrirModalCrear"
    />

    <!-- FIRMAS INSTITUCIONALES PARA IMPRESIÓN/PDF -->
    <div class="d-none d-print-block mt-5 pt-4">
      <div class="row text-center pt-4">
        <div class="col-4">
          <div class="border-top border-dark mx-3 pt-2">
            <div class="fw-bold fs-8 text-dark">{{ authStore.userName }}</div>
            <div class="text-muted fs-8">Servidor(a) Responsable</div>
          </div>
        </div>
        <div class="col-4">
          <div class="border-top border-dark mx-3 pt-2">
            <div class="fw-bold fs-8 text-dark">Coordinación de Estadística</div>
            <div class="text-muted fs-8">Revisión y Control de Metas</div>
          </div>
        </div>
        <div class="col-4">
          <div class="border-top border-dark mx-3 pt-2">
            <div class="fw-bold fs-8 text-dark">Dirección General IREMUJER</div>
            <div class="text-muted fs-8">Firma y Sello Institucional</div>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal Formulario / Información de Reporte -->
    <ReporteModalForm
      v-if="modalAbierto"
      :actividad-codigo="actividadCodigo"
      :reporte-para-editar="reporteEnEdicion"
      :solo-lectura="esModoLectura"
      @close="cerrarModal"
      @saved="onReporteGuardado"
    />

    <!-- Modal de Exportación con Filtros (Fechas, Municipios, Parroquias, Excel y PDF) -->
    <ExportarModal
      v-if="modalExportarAbierto"
      :actividad-codigo="actividadCodigo"
      :actividad-nombre="actividadActual?.nombre || ''"
      :reportes-base="reportesStore.getReportesPorActividad(actividadCodigo)"
      :es-atencion-ciudadano="esSinSoporteFisico"
      @close="modalExportarAbierto = false"
      @exportar-pdf="onEjecutarExportarPdf"
    />
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useAuthStore } from '@/stores/authStore';
import { useTerritorioStore } from '@/stores/territorioStore';
import { useReportesStore } from '@/stores/reportesStore';
import { useToastStore } from '@/stores/toastStore';
import { useNotificationModalStore } from '@/stores/notificationModalStore';

import ActividadHeader from '@/components/actividad/ActividadHeader.vue';
import ActividadKpis from '@/components/actividad/ActividadKpis.vue';
import ActividadFilters from '@/components/actividad/ActividadFilters.vue';
import ActividadTable from '@/components/actividad/ActividadTable.vue';
import ExportarModal from '@/components/actividad/ExportarModal.vue';
import ReporteModalForm from '@/components/reportes/ReporteModalForm.vue';

const route = useRoute();
const authStore = useAuthStore();
const territorioStore = useTerritorioStore();
const reportesStore = useReportesStore();
const toastStore = useToastStore();

const actividadCodigo = computed(() => {
  return decodeURIComponent(route.params.codigo || '010007');
});

const actividadActual = computed(() => {
  return territorioStore.getActividadByCodigo(actividadCodigo.value);
});

const currentPrograma = computed(() => {
  return actividadActual.value?.programa || null;
});

const esAtencionCiudadano = computed(() => {
  return (
    actividadCodigo.value === '010007' ||
    actividadCodigo.value.includes('ATENCIÓN AL CIUDADANO')
  );
});

const esSoloAdmin = computed(() => {
  return Boolean(actividadActual.value?.esquemaDetalles?.soloAdmin);
});

const esSinSoporteFisico = computed(() => {
  return esAtencionCiudadano.value || actividadActual.value?.requiereSoporteFisico === false;
});

const reportesFiltrados = computed(() => {
  return reportesStore.getReportesPorActividad(actividadCodigo.value);
});

const kpis = computed(() => {
  return reportesStore.getKpisPorActividad(actividadCodigo.value);
});

// Modal State
const modalAbierto = ref(false);
const reporteEnEdicion = ref(null);
const esModoLectura = ref(false);
const modalExportarAbierto = ref(false);
const reportesParaExportarPdf = ref(null);
const filtrosExportacion = ref(null);

const reportesParaTabla = computed(() => {
  return reportesParaExportarPdf.value || reportesFiltrados.value;
});

const abrirModalCrear = () => {
  if (esSoloAdmin.value && !authStore.isAdmin) {
    modalStore.showWarning({
      title: 'Registro Exclusivo de Administrador',
      message: 'Esta actividad administrativa del Programa 01 es registrada únicamente por el perfil Administrador.'
    });
    return;
  }
  reporteEnEdicion.value = null;
  esModoLectura.value = false;
  modalAbierto.value = true;
};

const abrirModalVer = (rep) => {
  reporteEnEdicion.value = rep;
  esModoLectura.value = true;
  modalAbierto.value = true;
};

const abrirModalEditar = (rep) => {
  reporteEnEdicion.value = rep;
  esModoLectura.value = false;
  modalAbierto.value = true;
};

const cerrarModal = () => {
  modalAbierto.value = false;
  reporteEnEdicion.value = null;
  esModoLectura.value = false;
};

const onReporteGuardado = () => {
  // Callback opcional tras guardar
};

const abrirModalExportar = () => {
  modalExportarAbierto.value = true;
};

const onEjecutarExportarPdf = ({ reportesFiltrados, filtros }) => {
  reportesParaExportarPdf.value = reportesFiltrados;
  filtrosExportacion.value = filtros;
  toastStore.info(
    'Generando Reporte PDF',
    `Preparando documento oficial con ${reportesFiltrados.length} registros seleccionados.`
  );
  setTimeout(() => {
    window.print();
    setTimeout(() => {
      reportesParaExportarPdf.value = null;
      filtrosExportacion.value = null;
    }, 1200);
  }, 350);
};

const modalStore = useNotificationModalStore();

const handleBadgeClick = (rep) => {
  if (esSinSoporteFisico.value) {
    modalStore.showWarning({
      title: 'Actividad sin Soporte Físico',
      message: esSoloAdmin.value
        ? 'Esta actividad administrativa opera como registro directo del Administrador; no requiere soporte físico.'
        : 'Atención al Ciudadano opera bajo registro digital continuo; no requiere la consignación de carpetas físicas en oficina.'
    });
    return;
  }

  if (authStore.isAdmin) {
    reportesStore.toggleEstadoFisico(rep.id);
  } else {
    modalStore.showWarning({
      title: 'Acceso Restringido - Soporte Físico',
      message: 'Tu rol actual de Trabajador no tiene permisos para marcar este expediente como ENTREGADO en físico. Para validar el soporte, consigna la carpeta firmada ante la Dirección de Planificación.',
      itemDetails: `El reporte del ${rep.fecha || 'día seleccionado'} (${rep.actividadCodigo || actividadCodigo.value}) está pendiente de consignación física.`
    });
  }
};

const confirmarEliminar = (id) => {
  const rep = reportesStore.reportes.find(r => r.id === id);
  const infoExtra = rep 
    ? `${rep.actividadCodigo} — ${rep.fecha || 'Sin fecha'} (${rep.totalBeneficiarios} beneficiarios en ${rep.direccionLugar || rep.municipio})`
    : 'Registro seleccionado para eliminación';

  modalStore.confirmDelete({
    title: '¿Eliminar Reporte Institucional?',
    message: 'Esta acción eliminará de forma permanente el reporte de la base de datos de Iremujer. Los totales y metas físicas se actualizarán inmediatamente.',
    itemDetails: infoExtra,
    confirmText: 'Sí, Eliminar Registro',
    onConfirm: () => {
      reportesStore.eliminarReporte(id);
    }
  });
};

watch(() => route.params.codigo, () => {
  reportesStore.limpiarFiltros();
});
</script>
