import { defineStore } from 'pinia';
import { reportesService } from '../services/reportesService';
import { useToastStore } from './toastStore';
import { ESTADOS_REPORTE, getAnioActual } from '../utils/constants';

export const useReportesStore = defineStore('reportes', {
  state: () => ({
    reportes: [],
    loading: false,
    initialized: false,
    filtroEstado: ESTADOS_REPORTE.TODOS,
    filtroPeriodo: 'TODOS',
    filtroAnio: getAnioActual(),
    filtroMunicipio: '',
    filtroParroquia: '',
    filtroComuna: '',
    busquedaTexto: '',
    vistaModo: 'tabla'
  }),

  getters: {
    getReportesPorActividad: (state) => (actividadCodigo) => {
      return state.reportes.filter((rep) => {
        const matchAct = !actividadCodigo || rep.actividadCodigo === actividadCodigo;
        if (!matchAct) return false;

        if (state.filtroAnio && state.filtroAnio !== 'TODOS' && rep.anioFiscal) {
          if (Number(rep.anioFiscal) !== Number(state.filtroAnio)) return false;
        }

        const matchEstado = state.filtroEstado === ESTADOS_REPORTE.TODOS || rep.estado === state.filtroEstado;
        if (!matchEstado) return false;

        if (state.filtroMunicipio && rep.municipio !== state.filtroMunicipio) return false;
        if (state.filtroParroquia && rep.parroquia !== state.filtroParroquia) return false;
        if (state.filtroComuna && rep.comuna !== state.filtroComuna) return false;

        if (state.filtroPeriodo !== 'TODOS') {
          const matchPeriodo =
            rep.mes === state.filtroPeriodo ||
            rep.trimestre === state.filtroPeriodo ||
            rep.semestre === state.filtroPeriodo;
          if (!matchPeriodo) return false;
        }

        if (state.busquedaTexto.trim()) {
          const query = state.busquedaTexto.toLowerCase();
          const matchTexto =
            rep.id.toLowerCase().includes(query) ||
            (rep.responsables && rep.responsables.some((r) => r.toLowerCase().includes(query))) ||
            (rep.responsablePrincipal && rep.responsablePrincipal.toLowerCase().includes(query)) ||
            (rep.municipio && rep.municipio.toLowerCase().includes(query)) ||
            (rep.parroquia && rep.parroquia.toLowerCase().includes(query)) ||
            (rep.comuna && rep.comuna.toLowerCase().includes(query)) ||
            (rep.descripcion && rep.descripcion.toLowerCase().includes(query)) ||
            JSON.stringify(rep.detalles || {}).toLowerCase().includes(query);
          if (!matchTexto) return false;
        }

        return true;
      });
    },

    getKpisPorActividad: (state) => (actividadCodigo) => {
      const universo = state.reportes.filter((r) => {
        if (actividadCodigo && r.actividadCodigo !== actividadCodigo) return false;
        if (state.filtroAnio && state.filtroAnio !== 'TODOS' && r.anioFiscal) {
          if (Number(r.anioFiscal) !== Number(state.filtroAnio)) return false;
        }
        if (state.filtroPeriodo !== 'TODOS') {
          const matchPeriodo =
            r.mes === state.filtroPeriodo ||
            r.trimestre === state.filtroPeriodo ||
            r.semestre === state.filtroPeriodo;
          if (!matchPeriodo) return false;
        }
        return true;
      });

      const totalBeneficiarios = universo.reduce((acc, curr) => acc + (Number(curr.totalBeneficiarios) || 0), 0);
      const totalReportes = universo.length;
      const entregados = universo.filter((r) => r.estado === ESTADOS_REPORTE.ENTREGADO).length;
      const pendientes = universo.filter((r) => r.estado === ESTADOS_REPORTE.PENDIENTE).length;

      return {
        totalBeneficiarios,
        totalReportes,
        entregados,
        pendientes
      };
    },

    getReportesPorTrabajador: (state) => (userIdOrName) => {
      if (!userIdOrName) return [];
      const query = String(userIdOrName).toLowerCase();
      return state.reportes.filter(
        (r) =>
          r.creadoPorId === userIdOrName ||
          (r.responsablesDetalle && r.responsablesDetalle.some((d) => d.usuarioId === userIdOrName)) ||
          (r.responsables && r.responsables.some((resp) => resp.toLowerCase().includes(query))) ||
          (r.responsablePrincipal && r.responsablePrincipal.toLowerCase().includes(query))
      );
    }
  },

  actions: {
    async cargarReportes(params = {}) {
      this.loading = true;
      try {
        const res = await reportesService.getReportes({ limit: 500, ...params });
        this.reportes = res?.items || [];
        this.initialized = true;
      } catch (e) {
        console.error('[reportesStore] Error cargando reportes:', e);
      } finally {
        this.loading = false;
      }
    },

    resetReportes() {
      this.reportes = [];
      this.initialized = false;
      this.limpiarFiltros();
    },

    async agregarReporte(nuevoReporte) {
      const toastStore = useToastStore();
      this.loading = true;
      try {
        const item = await reportesService.createReporte(nuevoReporte);
        this.reportes.unshift(item);
        toastStore.success(
          '¡Reporte Creado con Éxito!',
          `Se registró el reporte ${item.id} (${item.actividadCodigo}) con ${item.totalBeneficiarios} beneficiarios.`
        );
        return item;
      } catch (e) {
        toastStore.error('Error al Crear Reporte', e.message);
        throw e;
      } finally {
        this.loading = false;
      }
    },

    async actualizarReporte(id, datosActualizados) {
      const toastStore = useToastStore();
      this.loading = true;
      try {
        const existente = this.reportes.find((r) => r.id === id || r.uuid === id);
        const payload = {
          ...datosActualizados,
          ...(existente?.version ? { version: existente.version } : {})
        };
        const actualizado = await reportesService.updateReporte(id, payload);
        const idx = this.reportes.findIndex((r) => r.id === id || r.uuid === id);
        if (idx !== -1) {
          this.reportes[idx] = actualizado;
        }
        toastStore.success(
          'Reporte Actualizado',
          `El registro ${actualizado.id} ha sido actualizado correctamente en el sistema.`
        );
        return actualizado;
      } catch (e) {
        if (e.code === 'VERSION_CONFLICT') {
          await this.cargarReportes();
        }
        toastStore.error('Error al Actualizar Reporte', e.message);
        throw e;
      } finally {
        this.loading = false;
      }
    },

    async eliminarReporte(id) {
      const toastStore = useToastStore();
      this.loading = true;
      try {
        const existente = this.reportes.find((r) => r.id === id || r.uuid === id);
        const eliminado = await reportesService.deleteReporte(id, existente?.version);
        const idx = this.reportes.findIndex((r) => r.id === id || r.uuid === id);
        if (idx !== -1) {
          this.reportes.splice(idx, 1);
        }
        toastStore.success(
          'Reporte Eliminado',
          `Se ha removido el reporte ${eliminado.id} de la base institucional.`
        );
        return true;
      } catch (e) {
        if (e.code === 'VERSION_CONFLICT') {
          await this.cargarReportes();
        }
        toastStore.error('Error al Eliminar', e.message);
        return false;
      } finally {
        this.loading = false;
      }
    },

    async toggleEstadoFisico(id) {
      const toastStore = useToastStore();
      try {
        const existente = this.reportes.find((r) => r.id === id || r.uuid === id);
        const res = await reportesService.toggleEstadoFisico(id, existente?.version);
        const idx = this.reportes.findIndex((r) => r.id === id || r.uuid === id);
        if (idx !== -1) {
          this.reportes[idx] = res.reporte;
        }

        if (res.nuevoEstado === ESTADOS_REPORTE.ENTREGADO) {
          toastStore.success(
            'Soporte Físico Validado',
            `Reporte ${id} marcado como ENTREGADO y recibido en físico en oficina.`
          );
        } else {
          toastStore.warning(
            'Estado Revertido a Pendiente',
            `Reporte ${id} ahora figura pendiente por entrega de papel.`
          );
        }
        return true;
      } catch (err) {
        if (err.code === 'ATENCION_CIUDADANO_SIN_SOPORTE') {
          toastStore.info(
            'Sin Soporte Físico',
            'Atención al Ciudadano es un registro de total continuo digital; no requiere soporte físico de papel.'
          );
        } else if (err.code === 'ACCESO_RESTRINGIDO_ADMIN') {
          toastStore.warning(
            'Acceso Restringido',
            'Solo el personal administrativo puede validar la recepción física de carpetas y soportes.'
          );
        } else {
          if (err.code === 'VERSION_CONFLICT') {
            await this.cargarReportes();
          }
          toastStore.error('Error de Validación', err.message);
        }
        return false;
      }
    },

    setFiltroEstado(estado) {
      this.filtroEstado = estado;
    },

    setFiltroPeriodo(periodo) {
      this.filtroPeriodo = periodo;
    },

    setFiltroAnio(anio) {
      this.filtroAnio = anio;
    },

    setFiltrosTerritorio({ municipio, parroquia, comuna }) {
      this.filtroMunicipio = municipio || '';
      this.filtroParroquia = parroquia || '';
      this.filtroComuna = comuna || '';
    },

    limpiarFiltros() {
      this.filtroEstado = ESTADOS_REPORTE.TODOS;
      this.filtroPeriodo = 'TODOS';
      this.filtroAnio = getAnioActual();
      this.filtroMunicipio = '';
      this.filtroParroquia = '';
      this.filtroComuna = '';
      this.busquedaTexto = '';
    },

    setVistaModo(modo) {
      this.vistaModo = modo;
    }
  }
});
