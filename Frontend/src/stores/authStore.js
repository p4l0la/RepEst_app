import { defineStore } from 'pinia';
import { authService } from '../services/authService';
import { ROLES } from '../utils/constants';

export const useAuthStore = defineStore('auth', {
  state: () => {
    const initialUser = authService.getInitialUser();
    return {
      currentUser: initialUser,
      isAuthenticated: Boolean(initialUser),
      sessionChecked: false,
      loading: false,
      error: null
    };
  },

  getters: {
    isAdmin: (state) => state.currentUser?.rol === ROLES.ADMIN,
    isTrabajador: (state) => state.currentUser?.rol === ROLES.TRABAJADOR,
    userName: (state) => state.currentUser?.nombre || 'Usuario Iremujer',
    userRole: (state) => state.currentUser?.rol || 'Invitado',
    userId: (state) => state.currentUser?.id || null
  },

  actions: {
    async initSession() {
      if (this.sessionChecked) return;
      try {
        const user = await authService.getCurrentUser();
        this.currentUser = user;
        this.isAuthenticated = Boolean(user);
      } finally {
        this.sessionChecked = true;
      }
    },

    async login(identifier, password, rememberMe = true) {
      this.loading = true;
      this.error = null;
      try {
        const result = await authService.login(identifier, password, rememberMe);
        if (result.success && result.user) {
          this.currentUser = result.user;
          this.isAuthenticated = true;
          this.sessionChecked = true;
          return { success: true, user: result.user };
        }
        this.error = result.error || 'Credenciales inválidas';
        return { success: false, error: this.error };
      } catch (err) {
        this.error = err.message || 'Ocurrió un error en el inicio de sesión.';
        return { success: false, error: this.error };
      } finally {
        this.loading = false;
      }
    },

    async switchUserByRole(role) {
      this.loading = true;
      this.error = null;
      try {
        const user = await authService.switchUserByRole(role);
        this.currentUser = user;
        this.isAuthenticated = true;
        this.sessionChecked = true;
        return user;
      } finally {
        this.loading = false;
      }
    },

    async logout() {
      this.loading = true;
      try {
        await authService.logout();
        this.currentUser = null;
        this.isAuthenticated = false;
        this.error = null;
      } finally {
        this.loading = false;
      }
    }
  }
});
