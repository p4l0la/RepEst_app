import { defineStore } from 'pinia';

export const useNotificationModalStore = defineStore('notificationModal', {
  state: () => ({
    isOpen: false,
    type: 'delete', // 'delete' | 'warning' | 'success'
    title: '',
    message: '',
    itemDetails: '',
    confirmText: 'Aceptar',
    cancelText: 'Cancelar',
    showCancel: true,
    onConfirmCallback: null,
    onCancelCallback: null
  }),

  actions: {
    confirmDelete({
      title = '¿Confirmar Eliminación?',
      message = '¿Estás seguro de que deseas eliminar este registro? Esta acción es irreversible.',
      itemDetails = '',
      confirmText = 'Sí, Eliminar',
      cancelText = 'Cancelar',
      onConfirm = null,
      onCancel = null
    }) {
      this.type = 'delete';
      this.title = title;
      this.message = message;
      this.itemDetails = itemDetails;
      this.confirmText = confirmText;
      this.cancelText = cancelText;
      this.showCancel = true;
      this.onConfirmCallback = onConfirm;
      this.onCancelCallback = onCancel;
      this.isOpen = true;
    },

    showWarning({
      title = 'Atención Requerida',
      message = 'Por favor verifica la información antes de continuar.',
      itemDetails = '',
      confirmText = 'Entendido',
      onAccept = null
    }) {
      this.type = 'warning';
      this.title = title;
      this.message = message;
      this.itemDetails = itemDetails;
      this.confirmText = confirmText;
      this.cancelText = '';
      this.showCancel = false;
      this.onConfirmCallback = onAccept;
      this.onCancelCallback = null;
      this.isOpen = true;
    },

    showSuccess({
      title = '¡Operación Exitosa!',
      message = 'El proceso se ha completado satisfactoriamente.',
      itemDetails = '',
      confirmText = 'Continuar',
      onAccept = null
    }) {
      this.type = 'success';
      this.title = title;
      this.message = message;
      this.itemDetails = itemDetails;
      this.confirmText = confirmText;
      this.cancelText = '';
      this.showCancel = false;
      this.onConfirmCallback = onAccept;
      this.onCancelCallback = null;
      this.isOpen = true;
    },

    confirm() {
      if (typeof this.onConfirmCallback === 'function') {
        this.onConfirmCallback();
      }
      this.close();
    },

    cancel() {
      if (typeof this.onCancelCallback === 'function') {
        this.onCancelCallback();
      }
      this.close();
    },

    close() {
      this.isOpen = false;
      this.onConfirmCallback = null;
      this.onCancelCallback = null;
      this.itemDetails = '';
    }
  }
});
