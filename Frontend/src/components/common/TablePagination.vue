<template>
  <div v-if="totalPaginas > 1" class="table-pagination d-print-none">
    <div class="table-pagination-summary text-secondary fs-8">
      Mostrando
      <span class="fw-bold text-dark">{{ indiceInicio }}-{{ indiceFin }}</span>
      de
      <span class="fw-bold text-dark">{{ totalRegistros }}</span>
      {{ etiqueta }}
    </div>

    <nav :aria-label="ariaLabel">
      <ul class="pagination pagination-sm mb-0">
        <li class="page-item" :class="{ disabled: paginaActual === 1 }">
          <button
            type="button"
            class="page-link"
            aria-label="Página anterior"
            :disabled="paginaActual === 1"
            @click="cambiarPagina(paginaActual - 1)"
          >
            <i class="bi bi-chevron-left"></i>
          </button>
        </li>

        <li
          v-for="(item, index) in paginasVisibles"
          :key="item === '...' ? `ellipsis-${index}` : item"
          class="page-item"
          :class="{
            active: item === paginaActual,
            disabled: item === '...',
            'is-ellipsis': item === '...'
          }"
        >
          <span v-if="item === '...'" class="page-link" aria-hidden="true">…</span>
          <button
            v-else
            type="button"
            class="page-link fw-semibold"
            :aria-current="item === paginaActual ? 'page' : undefined"
            @click="cambiarPagina(item)"
          >
            {{ item }}
          </button>
        </li>

        <li class="page-item" :class="{ disabled: paginaActual === totalPaginas }">
          <button
            type="button"
            class="page-link"
            aria-label="Página siguiente"
            :disabled="paginaActual === totalPaginas"
            @click="cambiarPagina(paginaActual + 1)"
          >
            <i class="bi bi-chevron-right"></i>
          </button>
        </li>
      </ul>
    </nav>
  </div>
</template>

<script setup>
import { computed } from 'vue';

const props = defineProps({
  paginaActual: {
    type: Number,
    required: true
  },
  totalPaginas: {
    type: Number,
    required: true
  },
  totalRegistros: {
    type: Number,
    required: true
  },
  indiceInicio: {
    type: Number,
    required: true
  },
  indiceFin: {
    type: Number,
    required: true
  },
  etiqueta: {
    type: String,
    default: 'registros'
  },
  ariaLabel: {
    type: String,
    default: 'Navegación de páginas'
  }
});

const emit = defineEmits(['update:paginaActual']);

const paginasVisibles = computed(() => {
  const total = props.totalPaginas;
  const actual = props.paginaActual;

  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }

  const paginas = [1];
  let inicio = Math.max(2, actual - 1);
  let fin = Math.min(total - 1, actual + 1);

  if (actual <= 3) fin = Math.min(total - 1, 4);
  if (actual >= total - 2) inicio = Math.max(2, total - 3);

  if (inicio > 2) paginas.push('...');
  for (let i = inicio; i <= fin; i++) paginas.push(i);
  if (fin < total - 1) paginas.push('...');
  paginas.push(total);

  return paginas;
});

const cambiarPagina = (pagina) => {
  if (pagina < 1 || pagina > props.totalPaginas || pagina === props.paginaActual) return;
  emit('update:paginaActual', pagina);
};
</script>
