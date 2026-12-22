import { MUNICIPIOS_LARA, PROGRAMAS } from './mockData';
import { apiRequest } from './httpClient';

const RESPONSABLES_BASE = [
  'Dra. Carmen Alvarado',
  'Lcda. María Mendoza',
  'Abg. Yulisbeth Pérez',
  'Psic. Ana Gabriela Torrealba',
  'Lcda. Elena Colmenárez',
  'T.S. Rosaura Vargas'
];

export const territorioService = {
  getInitialMunicipios() {
    return [...MUNICIPIOS_LARA];
  },

  getInitialProgramas() {
    return [...PROGRAMAS];
  },

  getInitialResponsables() {
    return [...RESPONSABLES_BASE];
  },

  async getBootstrap() {
    return apiRequest('/catalogo/bootstrap');
  }
};
