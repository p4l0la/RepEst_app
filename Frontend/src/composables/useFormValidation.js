import { ref, computed } from 'vue';

export const validators = {
  required: (message = 'Este campo es obligatorio') => (value) => {
    if (value === null || value === undefined) return message;
    if (typeof value === 'string' && !value.trim()) return message;
    if (Array.isArray(value) && value.length === 0) return message;
    return null;
  },

  numeric: (message = 'Debe ser un número válido') => (value) => {
    if (value === null || value === undefined || value === '') return null;
    return !isNaN(Number(value)) ? null : message;
  },

  minNumber: (min = 1, message) => (value) => {
    if (value === null || value === undefined || value === '') return null;
    const num = Number(value);
    const msg = message || `El valor debe ser al menos ${min}`;
    return num >= min ? null : msg;
  },

  minLength: (min = 3, message) => (value) => {
    if (!value) return null;
    const msg = message || `Debe tener al menos ${min} caracteres`;
    return String(value).trim().length >= min ? null : msg;
  }
};

/**
 * Composable para validación de formularios reactivos
 */
export function useFormValidation() {
  const errors = ref({});

  const hasErrors = computed(() => Object.keys(errors.value).length > 0);

  const firstError = computed(() => {
    const keys = Object.keys(errors.value);
    return keys.length > 0 ? errors.value[keys[0]] : null;
  });

  const clearErrors = () => {
    errors.value = {};
  };

  const clearFieldError = (field) => {
    if (errors.value[field]) {
      const next = { ...errors.value };
      delete next[field];
      errors.value = next;
    }
  };

  const setError = (field, message) => {
    errors.value = {
      ...errors.value,
      [field]: message
    };
  };

  /**
   * Valida un solo campo
   * @param {string} field 
   * @param {any} value 
   * @param {Array<Function>} fieldRules 
   * @returns {string|null}
   */
  const validateField = (field, value, fieldRules = []) => {
    for (const rule of fieldRules) {
      const result = rule(value);
      if (result) {
        setError(field, result);
        return result;
      }
    }
    clearFieldError(field);
    return null;
  };

  /**
   * Valida el formulario completo según un esquema de reglas
   * @param {Object} values 
   * @param {Record<string, Array<Function>>} rules 
   * @returns {boolean}
   */
  const validateForm = (values, rules) => {
    const newErrors = {};

    for (const [field, fieldRules] of Object.entries(rules)) {
      const val = values[field];
      for (const rule of fieldRules) {
        const error = rule(val);
        if (error) {
          newErrors[field] = error;
          break; // Primer error de este campo
        }
      }
    }

    errors.value = newErrors;
    return Object.keys(newErrors).length === 0;
  };

  return {
    errors,
    hasErrors,
    firstError,
    validateField,
    validateForm,
    setError,
    clearFieldError,
    clearErrors,
    validators
  };
}
