import { defineStore } from 'pinia';
import { territorioService } from '../services/territorioService';

const normalizeText = (value) =>
  String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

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

    findMunicipio(municipioNombre) {
      if (!municipioNombre) return null;
      const raw = String(municipioNombre).trim();
      const normalized = normalizeText(raw);
      if (!normalized) return null;

      return (
        this.municipios.find((m) => m.id === raw) ||
        this.municipios.find((m) => normalizeText(m.nombre) === normalized) ||
        this.municipios.find((m) => normalizeText(m.nombre).startsWith(`${normalized} (`)) ||
        this.municipios.find((m) => normalized.startsWith(`${normalizeText(m.nombre)} (`)) ||
        null
      );
    },

    findParroquia(municipioNombre, parroquiaNombre) {
      if (!municipioNombre || !parroquiaNombre) return null;
      const mun = this.findMunicipio(municipioNombre);
      if (!mun) return null;

      const raw = String(parroquiaNombre).trim();
      const normalized = normalizeText(raw);
      if (!normalized) return null;

      return (
        mun.parroquias.find((p) => p.id === raw) ||
        mun.parroquias.find((p) => normalizeText(p.nombre) === normalized) ||
        null
      );
    },

    getParroquiasByMunicipio(municipioNombre) {
      if (!municipioNombre) return [];
      const mun = this.findMunicipio(municipioNombre);
      return mun ? mun.parroquias : [];
    },

    getComunasByParroquia(municipioNombre, parroquiaNombre) {
      if (!municipioNombre || !parroquiaNombre) return [];
      const parr = this.findParroquia(municipioNombre, parroquiaNombre);
      return parr ? parr.comunas : [];
    },

    resolveTerritorioIds(municipioNombre, parroquiaNombre, comunaNombre) {
      const mun = this.findMunicipio(municipioNombre);
      const parr = this.findParroquia(municipioNombre, parroquiaNombre);
      const comObj =
        parr?.comunasDetalle?.find((c) => c.nombre === comunaNombre || c.id === comunaNombre) ||
        parr?.comunasDetalle?.find((c) => normalizeText(c.nombre) === normalizeText(comunaNombre));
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
