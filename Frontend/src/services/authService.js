import { STORAGE_KEYS } from '../utils/constants';
import { apiRequest, setAccessToken, getAccessToken } from './httpClient';

export const authService = {
  getInitialUser() {
    try {
      if (!getAccessToken()) return null;
      const savedUser = localStorage.getItem(STORAGE_KEYS.ACTIVE_USER);
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  },

  async getCurrentUser() {
    try {
      if (getAccessToken()) {
        const res = await apiRequest('/auth/me');
        if (res?.user) {
          localStorage.setItem(STORAGE_KEYS.ACTIVE_USER, JSON.stringify(res.user));
          return res.user;
        }
      }

      // Intentar hidratación vía cookie HttpOnly de refresh
      const refreshed = await apiRequest('/auth/refresh', { method: 'POST' }, { retryOn401: false });
      if (refreshed?.accessToken && refreshed?.user) {
        setAccessToken(refreshed.accessToken);
        localStorage.setItem(STORAGE_KEYS.ACTIVE_USER, JSON.stringify(refreshed.user));
        return refreshed.user;
      }
      return null;
    } catch {
      setAccessToken(null);
      localStorage.removeItem(STORAGE_KEYS.ACTIVE_USER);
      return null;
    }
  },

  async login(identifier, password, rememberMe = true) {
    try {
      const res = await apiRequest(
        '/auth/login',
        {
          method: 'POST',
          body: JSON.stringify({ identifier, password, rememberMe })
        },
        { retryOn401: false }
      );

      if (res?.accessToken && res?.user) {
        setAccessToken(res.accessToken);
        localStorage.setItem(STORAGE_KEYS.ACTIVE_USER, JSON.stringify(res.user));
        return { success: true, user: res.user };
      }

      return { success: false, error: 'Respuesta inválida del servidor.' };
    } catch (err) {
      return { success: false, error: err.message || 'Credenciales inválidas.' };
    }
  },

  async switchUserByRole(role) {
    const res = await apiRequest(
      '/auth/demo-switch',
      {
        method: 'POST',
        body: JSON.stringify({ role })
      },
      { retryOn401: false }
    );

    if (res?.accessToken && res?.user) {
      setAccessToken(res.accessToken);
      localStorage.setItem(STORAGE_KEYS.ACTIVE_USER, JSON.stringify(res.user));
      return res.user;
    }
    throw new Error('No se pudo alternar el rol de demostración.');
  },

  async logout() {
    try {
      await apiRequest('/auth/logout', { method: 'POST' }, { retryOn401: false });
    } catch {
      // Ignorar si ya expiró en servidor
    } finally {
      setAccessToken(null);
      localStorage.removeItem(STORAGE_KEYS.ACTIVE_USER);
    }
    return true;
  },

  async register(payload) {
    return apiRequest(
      '/auth/register',
      {
        method: 'POST',
        body: JSON.stringify(payload)
      },
      { retryOn401: false }
    );
  }
};
