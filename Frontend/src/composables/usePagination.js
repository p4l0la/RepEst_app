import { ref, computed, watch, onMounted, onUnmounted } from 'vue';
import { DEFAULT_PAGE_SIZE } from '@/utils/constants';

/**
 * Composable reutilizable para paginación de listas y tablas con soporte de impresión
 * @param {import('vue').Ref<Array>} itemsRef - Referencia reactiva a la lista de elementos
 * @param {number} pageSize - Elementos por página
 */
export function usePagination(itemsRef, pageSize = DEFAULT_PAGE_SIZE) {
  const paginaActual = ref(1);
  const registrosPorPagina = ref(pageSize);
  const esImpresion = ref(false);

  const totalRegistros = computed(() => (itemsRef.value ? itemsRef.value.length : 0));

  const totalPaginas = computed(() => {
    return Math.max(1, Math.ceil(totalRegistros.value / registrosPorPagina.value));
  });

  const indiceInicio = computed(() => {
    if (totalRegistros.value === 0) return 0;
    return (paginaActual.value - 1) * registrosPorPagina.value + 1;
  });

  const indiceFin = computed(() => {
    return Math.min(paginaActual.value * registrosPorPagina.value, totalRegistros.value);
  });

  const itemsPaginados = computed(() => {
    if (!itemsRef.value) return [];
    // En modo impresión o si la lista cabe en una sola página, mostramos todos
    if (esImpresion.value || totalRegistros.value <= registrosPorPagina.value) {
      return itemsRef.value;
    }
    const inicio = (paginaActual.value - 1) * registrosPorPagina.value;
    return itemsRef.value.slice(inicio, inicio + registrosPorPagina.value);
  });

  const irAPagina = (pagina) => {
    if (pagina >= 1 && pagina <= totalPaginas.value) {
      paginaActual.value = pagina;
    }
  };

  const paginaSiguiente = () => {
    if (paginaActual.value < totalPaginas.value) {
      paginaActual.value++;
    }
  };

  const paginaAnterior = () => {
    if (paginaActual.value > 1) {
      paginaActual.value--;
    }
  };

  // Reajustar página actual si la lista filtrada cambia de tamaño
  watch(totalPaginas, (nuevasPaginas) => {
    if (paginaActual.value > nuevasPaginas) {
      paginaActual.value = Math.max(1, nuevasPaginas);
    }
  });

  // Manejo de eventos de impresión del navegador
  const onBeforePrint = () => { esImpresion.value = true; };
  const onAfterPrint = () => { esImpresion.value = false; };

  onMounted(() => {
    window.addEventListener('beforeprint', onBeforePrint);
    window.addEventListener('afterprint', onAfterPrint);
  });

  onUnmounted(() => {
    window.removeEventListener('beforeprint', onBeforePrint);
    window.removeEventListener('afterprint', onAfterPrint);
  });

  return {
    paginaActual,
    registrosPorPagina,
    totalPaginas,
    totalRegistros,
    indiceInicio,
    indiceFin,
    itemsPaginados,
    esImpresion,
    irAPagina,
    paginaSiguiente,
    paginaAnterior
  };
}
