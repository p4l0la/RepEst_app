import { apiRequest } from './httpClient';

export const usuariosService = {
  async listarUsuarios() {
    return apiRequest('/usuarios');
  },

  async actualizarMiPerfil(payload) {
    return apiRequest('/usuarios/mi-perfil', {
      method: 'PUT',
      body: JSON.stringify(payload)
    });
  },

  async actualizarUsuario(id, payload) {
    return apiRequest(`/usuarios/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(payload)
    });
  },

  async aprobarSolicitud(id, rol = 'Trabajador') {
    return apiRequest(`/usuarios/${encodeURIComponent(id)}/aprobar`, {
      method: 'PATCH',
      body: JSON.stringify({ rol })
    });
  },

  async rechazarSolicitud(id) {
    return apiRequest(`/usuarios/${encodeURIComponent(id)}/rechazar`, {
      method: 'PATCH'
    });
  }
};
