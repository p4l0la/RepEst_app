import { defineStore } from 'pinia';
import { territorioService } from '../services/territorioService';

export const useTerritorioStore = defineStore('territorio', {
  state: () => ({
    municipios: territorioService.getInitialMunicipios(),
    programas: territorioService.getInitialProgramas(),
    responsablesList: territorioService.getInitialResponsables(),
    responsablesDetalle: [],
    loading: false,
    initialized: false
  }),

  actions: {
    async initTerritorio(force = false) {
      if (this.initialized && !force) return;
      this.loading = true;
      try {
        const data = await territorioService.getBootstrap();
        if (data) {
          this.municipios = data.municipios || [];
          this.programas = data.programas || [];
          this.responsablesList = data.responsables || [];
          this.responsablesDetalle = data.responsablesDetalle || [];
          this.initialized = true;
        }
      } catch (e) {
        console.error('[territorioStore] Error inicializando territorio desde backend:', e);
      } finally {
        this.loading = false;
      }
    },

    resetTerritorio() {
      this.initialized = false;
    },

    getParroquiasByMunicipio(municipioNombre) {
      if (!municipioNombre) return [];
      const mun = this.municipios.find((m) => m.nombre === municipioNombre || m.id === municipioNombre);
      return mun ? mun.parroquias : [];
    },

    getComunasByParroquia(municipioNombre, parroquiaNombre) {
      if (!municipioNombre || !parroquiaNombre) return [];
      const mun = this.municipios.find((m) => m.nombre === municipioNombre || m.id === municipioNombre);
      if (!mun) return [];
      const parr = mun.parroquias.find((p) => p.nombre === parroquiaNombre || p.id === parroquiaNombre);
      return parr ? parr.comunas : [];
    },

    resolveTerritorioIds(municipioNombre, parroquiaNombre, comunaNombre) {
      const mun = this.municipios.find((m) => m.nombre === municipioNombre || m.id === municipioNombre);
      const parr = mun?.parroquias?.find((p) => p.nombre === parroquiaNombre || p.id === parroquiaNombre);
      const comObj = parr?.comunasDetalle?.find((c) => c.nombre === comunaNombre || c.id === comunaNombre);
      return {
        municipioId: mun?.id || undefined,
        parroquiaId: parr?.id || undefined,
        comunaId: comObj?.id || null
      };
    },

    getProgramaByCodigo(codigoOId) {
      return this.programas.find((p) => p.codigo === codigoOId || p.id === codigoOId);
    },

    getActividadByCodigo(codigo) {
      for (const prog of this.programas) {
        const act = prog.actividades.find((a) => a.codigo === codigo || a.id === codigo);
        if (act) {
          return { ...act, programa: prog };
        }
      }
      return null;
    }
  }
});
