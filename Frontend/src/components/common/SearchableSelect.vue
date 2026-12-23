<template>
  <div ref="rootRef" class="searchable-select position-relative">
    <input
      ref="inputRef"
      type="text"
      class="form-control bg-white pe-5"
      :value="inputText"
      :placeholder="disabled ? disabledPlaceholder : placeholder"
      :disabled="disabled"
      :required="required"
      autocomplete="off"
      role="combobox"
      :aria-expanded="isOpen"
      :aria-controls="listboxId"
      :aria-activedescendant="activeOptionId"
      @focus="onFocus"
      @click="onInputClick"
      @input="onInput"
      @keydown.down.prevent="onArrowDown"
      @keydown.up.prevent="onArrowUp"
      @keydown.enter.prevent="onEnter"
      @keydown.esc.stop.prevent="onEscape"
      @blur="onBlur"
    />
    <button
      type="button"
      class="searchable-select-toggle"
      :disabled="disabled"
      tabindex="-1"
      :aria-label="isOpen ? 'Cerrar lista de opciones' : 'Abrir lista de opciones'"
      @mousedown.prevent="onToggle"
    >
      <i class="bi" :class="isOpen ? 'bi-chevron-up' : 'bi-chevron-down'"></i>
    </button>

    <transition name="select-pop">
      <ul
        v-if="isOpen && !disabled"
        :id="listboxId"
        class="searchable-select-menu"
        role="listbox"
      >
        <li v-if="filteredOptions.length === 0" class="searchable-select-empty">
          Sin coincidencias
        </li>
        <li
          v-for="(opt, idx) in filteredOptions"
          :id="`${listboxId}-opt-${idx}`"
          :key="getKey(opt, idx)"
          role="option"
          :aria-selected="getValue(opt) === modelValue"
          class="searchable-select-option"
          :class="{
            'is-active': idx === activeIndex,
            'is-selected': getValue(opt) === modelValue
          }"
          @mousedown.prevent="selectOption(opt)"
          @mouseenter="activeIndex = idx"
        >
          <span>{{ getLabel(opt) }}</span>
          <i v-if="getValue(opt) === modelValue" class="bi bi-check2"></i>
        </li>
      </ul>
    </transition>
  </div>
</template>

<script setup>
import { ref, computed, watch, nextTick } from 'vue';

const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  options: {
    type: Array,
    default: () => []
  },
  labelKey: {
    type: String,
    default: 'nombre'
  },
  valueKey: {
    type: String,
    default: 'nombre'
  },
  placeholder: {
    type: String,
    default: 'Escribe o selecciona...'
  },
  disabledPlaceholder: {
    type: String,
    default: 'Selecciona primero una opción'
  },
  disabled: {
    type: Boolean,
    default: false
  },
  required: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['update:modelValue', 'select']);

const listboxId = `searchable-${Math.random().toString(36).slice(2, 9)}`;

const rootRef = ref(null);
const inputRef = ref(null);
const isOpen = ref(false);
const isFiltering = ref(false);
const query = ref('');
const inputText = ref(props.modelValue || '');
const activeIndex = ref(-1);

const normalize = (value) =>
  String(value ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();

const getLabel = (opt) =>
  typeof opt === 'object' && opt !== null ? String(opt[props.labelKey] ?? '') : String(opt ?? '');

const getValue = (opt) =>
  typeof opt === 'object' && opt !== null ? String(opt[props.valueKey] ?? '') : String(opt ?? '');

const getKey = (opt, idx) => {
  if (typeof opt === 'object' && opt !== null) {
    return opt.id ?? `${getValue(opt)}-${idx}`;
  }
  return `${opt}-${idx}`;
};

const filteredOptions = computed(() => {
  const opts = props.options || [];
  if (!isFiltering.value) return opts;

  const tokens = normalize(query.value).split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return opts;

  return opts.filter((opt) => {
    const haystack = normalize(getLabel(opt));
    return tokens.every((token) => haystack.includes(token));
  });
});

const activeOptionId = computed(() => {
  if (!isOpen.value || activeIndex.value < 0) return undefined;
  return `${listboxId}-opt-${activeIndex.value}`;
});

watch(
  () => props.modelValue,
  (value) => {
    if (!isOpen.value) {
      inputText.value = value || '';
    }
  }
);

watch(
  () => props.disabled,
  (disabled) => {
    if (disabled) {
      isOpen.value = false;
      isFiltering.value = false;
      query.value = '';
      activeIndex.value = -1;
    }
  }
);

watch(activeIndex, (idx) => {
  if (!isOpen.value || idx < 0) return;
  nextTick(() => {
    const el = document.getElementById(`${listboxId}-opt-${idx}`);
    el?.scrollIntoView({ block: 'nearest' });
  });
});

const currentIndex = () =>
  props.options.findIndex((opt) => getValue(opt) === props.modelValue);

const openDropdown = () => {
  if (props.disabled) return;
  isOpen.value = true;
  isFiltering.value = false;
  query.value = '';
  const selectedIdx = currentIndex();
  activeIndex.value = selectedIdx >= 0 ? selectedIdx : (props.options.length > 0 ? 0 : -1);
};

const closeAndReset = () => {
  isOpen.value = false;
  isFiltering.value = false;
  query.value = '';
  activeIndex.value = -1;
  inputText.value = props.modelValue || '';
};

const onFocus = () => {
  if (props.disabled) return;
  openDropdown();
  nextTick(() => inputRef.value?.select());
};

const onInputClick = () => {
  if (props.disabled) return;
  if (!isOpen.value) {
    openDropdown();
  }
};

const onInput = (event) => {
  inputText.value = event.target.value;
  query.value = inputText.value;
  isFiltering.value = true;
  isOpen.value = true;
  activeIndex.value = filteredOptions.value.length > 0 ? 0 : -1;
};

const onToggle = () => {
  if (props.disabled) return;
  if (isOpen.value) {
    closeAndReset();
    inputRef.value?.blur();
  } else {
    openDropdown();
    inputRef.value?.focus();
  }
};

const selectOption = (opt) => {
  const value = getValue(opt);
  inputText.value = getLabel(opt);
  isOpen.value = false;
  isFiltering.value = false;
  query.value = '';
  activeIndex.value = -1;
  if (value !== props.modelValue) {
    emit('update:modelValue', value);
  }
  emit('select', opt);
};

const commitTypedValue = () => {
  const typed = normalize(inputText.value);
  if (typed) {
    const match =
      props.options.find((opt) => normalize(getLabel(opt)) === typed) ||
      props.options.find((opt) => normalize(getValue(opt)) === typed);
    if (match) {
      selectOption(match);
      return;
    }
  }
  inputText.value = props.modelValue || '';
};

const onBlur = () => {
  isOpen.value = false;
  isFiltering.value = false;
  query.value = '';
  activeIndex.value = -1;
  commitTypedValue();
};

const onArrowDown = () => {
  if (props.disabled) return;
  if (!isOpen.value) {
    openDropdown();
    return;
  }
  if (filteredOptions.value.length === 0) return;
  const next = activeIndex.value + 1;
  activeIndex.value = next >= filteredOptions.value.length ? 0 : next;
};

const onArrowUp = () => {
  if (props.disabled) return;
  if (!isOpen.value) {
    openDropdown();
    return;
  }
  if (filteredOptions.value.length === 0) return;
  const prev = activeIndex.value - 1;
  activeIndex.value = prev < 0 ? filteredOptions.value.length - 1 : prev;
};

const onEnter = () => {
  if (props.disabled) return;
  if (!isOpen.value) {
    openDropdown();
    return;
  }
  if (filteredOptions.value.length === 0) return;
  const idx = activeIndex.value >= 0 ? activeIndex.value : 0;
  selectOption(filteredOptions.value[idx]);
};

const onEscape = () => {
  closeAndReset();
  inputRef.value?.blur();
};
</script>

<style scoped>
.searchable-select-toggle {
  position: absolute;
  top: 0;
  right: 0;
  height: 100%;
  width: 2.5rem;
  border: 0;
  border-left: 1px solid #e2e8f0;
  background: transparent;
  color: #64748b;
  display: flex;
  align-items: center;
  justify-content: center;
  border-top-right-radius: 10px;
  border-bottom-right-radius: 10px;
  cursor: pointer;
  transition: color 0.18s ease, background-color 0.18s ease;
}

.searchable-select-toggle:hover:not(:disabled) {
  color: #1e293b;
  background-color: #f8fafc;
}

.searchable-select-toggle:disabled {
  cursor: not-allowed;
  opacity: 0.6;
}

.searchable-select-menu {
  position: absolute;
  top: calc(100% + 6px);
  left: 0;
  right: 0;
  z-index: 1080;
  max-height: 230px;
  overflow-y: auto;
  margin: 0;
  padding: 0.3rem;
  list-style: none;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  border-radius: 10px;
  box-shadow: 0 14px 30px rgba(15, 23, 42, 0.16);
  transform-origin: top center;
}

.searchable-select-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.5rem 0.7rem;
  border-radius: 7px;
  font-size: 0.875rem;
  color: #1e293b;
  cursor: pointer;
  transition: background-color 0.15s ease, color 0.15s ease;
}

.searchable-select-option.is-active {
  background-color: #eff6ff;
  color: #1d4ed8;
}

.searchable-select-option.is-selected {
  font-weight: 700;
}

.searchable-select-option i {
  color: #2563eb;
}

.searchable-select-empty {
  padding: 0.6rem 0.7rem;
  font-size: 0.8125rem;
  color: #64748b;
  text-align: center;
}

.select-pop-enter-active,
.select-pop-leave-active {
  transition: opacity 0.16s ease, transform 0.18s cubic-bezier(0.22, 1, 0.36, 1);
}

.select-pop-enter-from,
.select-pop-leave-to {
  opacity: 0;
  transform: translateY(-5px) scale(0.99);
}
</style>
