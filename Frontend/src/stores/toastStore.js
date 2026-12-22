import { defineStore } from 'pinia';

export const useToastStore = defineStore('toast', {
  state: () => ({
    toasts: []
  }),

  actions: {
    addToast({ title, message, type = 'info', duration = 4000 }) {
      const id = Date.now() + Math.random().toString(36).substring(2, 7);
      const newToast = { id, title, message, type };

      this.toasts.push(newToast);

      if (duration > 0) {
        setTimeout(() => {
          this.removeToast(id);
        }, duration);
      }
      return id;
    },

    removeToast(id) {
      const index = this.toasts.findIndex(t => t.id === id);
      if (index !== -1) {
        this.toasts.splice(index, 1);
      }
    },

    success(title, message = '') {
      return this.addToast({ title, message, type: 'success' });
    },

    error(title, message = '') {
      return this.addToast({ title, message, type: 'danger' });
    },

    warning(title, message = '') {
      return this.addToast({ title, message, type: 'warning' });
    },

    info(title, message = '') {
      return this.addToast({ title, message, type: 'info' });
    }
  }
});
