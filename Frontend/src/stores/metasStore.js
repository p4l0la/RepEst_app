import { defineStore } from 'pinia';
import { metasService } from '../services/metasService';
import { useToastStore } from './toastStore';
import { MESES_ANIO, getAnioActual, getMesActualKey, getMesActualNombre } from '../utils/constants';
import { calculateMetaPeriodo, generarMetasDefecto } from '../utils/calculations';

export { MESES_ANIO, getMesActualKey, getMesActualNombre };

export const useMetasStore = defineStore('metas', {
  state: () => ({
    anioFiscal: getAnioActual(),
    metas: metasService.getInitialMetas(),
    loading: false,
    initialized: false
  }),

  getters: {
    getMetasActividad: (state) => (actividadCodigo) => {
      if (!state.metas[actividadCodigo]) {
        return generarMetasDefecto(120);
      }
      return state.metas[actividadCodigo];
    },

    getMetaAnual: (state) => (actividadCodigo) => {
      const m = state.metas[actividadCodigo];
      if (!m) return 0;
      return Object.values(m).reduce((acc, curr) => acc + (Number(curr) || 0), 0);
    },

    getMetaMesActual: (state) => (actividadCodigo) => {
      const m = state.metas[actividadCodigo] || generarMetasDefecto(120);
      const key = getMesActualKey();
      return Number(m[key]) || 0;
    },

    getMetaPorPeriodo: (state) => (actividadCodigo, periodo = 'TODOS') => {
      const m = state.metas[actividadCodigo] || generarMetasDefecto(120);
      return calculateMetaPeriodo(m, periodo);
    }
  },

  actions: {
    async cargarMetas(anio = this.anioFiscal) {
      this.loading = true;
      try {
        const data = await metasService.getMetas(anio);
        if (data?.metas) {
          this.anioFiscal = data.anioFiscal || anio;
          this.metas = data.metas;
          this.initialized = true;
        }
      } catch (e) {
        console.error('[metasStore] Error cargando metas:', e);
      } finally {
        this.loading = false;
      }
    },

    resetMetasState() {
      this.initialized = false;
    },

    async guardarMetasActividad(actividadCodigo, nuevosMeses) {
      this.loading = true;
      try {
        const actualizadas = await metasService.saveMetasActividad(actividadCodigo, nuevosMeses, this.anioFiscal);
        this.metas[actividadCodigo] = actualizadas;
      } finally {
        this.loading = false;
      }
    },

    async guardarTodasLasMetas(todasLasMetas) {
      const toastStore = useToastStore();
      this.loading = true;
      try {
        const guardadas = await metasService.saveAllMetas(todasLasMetas, this.anioFiscal);
        this.metas = guardadas;
        toastStore.success(
          'Metas Guardadas',
          `La planificación mensual (${this.anioFiscal}) ha sido actualizada en la base de datos.`
        );
      } catch (e) {
        toastStore.error('Error', e.message || 'No se pudieron guardar las metas institucionales.');
        throw e;
      } finally {
        this.loading = false;
      }
    },

    async distribuirEquitativamente(actividadCodigo, totalAnual) {
      this.loading = true;
      try {
        const nuevas = await metasService.distribuirEquitativamente(actividadCodigo, totalAnual, this.anioFiscal);
        this.metas[actividadCodigo] = nuevas;
      } finally {
        this.loading = false;
      }
    },

    async restablecerValoresOficiales() {
      const toastStore = useToastStore();
      this.loading = true;
      try {
        const reset = await metasService.resetMetas(this.anioFiscal);
        this.metas = reset;
        toastStore.info(
          'Metas Restablecidas',
          `Se han restaurado las metas oficiales de ${this.anioFiscal} distribuidas en 12 meses.`
        );
        return reset;
      } catch (e) {
        toastStore.error('Error', e.message || 'No se pudieron restablecer las metas.');
        throw e;
      } finally {
        this.loading = false;
      }
    }
  }
});
