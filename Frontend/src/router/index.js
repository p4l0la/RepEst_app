import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '../stores/authStore';
import { useToastStore } from '../stores/toastStore';

const LoginView = () => import('../views/LoginView.vue');
const MainLayout = () => import('../views/MainLayout.vue');
const DashboardView = () => import('../views/DashboardView.vue');
const ActividadCrudView = () => import('../views/ActividadCrudView.vue');
const ConsolidadosView = () => import('../views/ConsolidadosView.vue');
const ConfiguracionView = () => import('../views/ConfiguracionView.vue');
const ConfiguracionUsuariosView = () => import('../views/ConfiguracionUsuariosView.vue');

const routes = [
  {
    path: '/login',
    name: 'Login',
    component: LoginView,
    meta: { public: true, title: 'Inicio de Sesión' }
  },
  {
    path: '/',
    redirect: '/dashboard'
  },
  {
    path: '/',
    component: MainLayout,
    meta: { requiresAuth: true },
    children: [
      {
        path: 'dashboard',
        name: 'Dashboard',
        component: DashboardView,
        meta: { title: 'Resumen General' }
      },
      {
        path: 'actividad/:codigo',
        name: 'ActividadCrud',
        component: ActividadCrudView,
        meta: { title: 'Gestión de Actividad' }
      },
      {
        path: 'consolidados',
        name: 'Consolidados',
        component: ConsolidadosView,
        meta: {
          title: 'Consolidados Estadísticos',
          requiresAdmin: true
        }
      },
      {
        path: 'configuracion',
        name: 'Configuracion',
        redirect: { name: 'ConfiguracionProgramadoMensual' }
      },
      {
        path: 'configuracion/programado-mensual',
        name: 'ConfiguracionProgramadoMensual',
        component: ConfiguracionView,
        meta: {
          title: 'Programado Mensual',
          requiresAdmin: true
        }
      },
      {
        path: 'configuracion/usuarios',
        name: 'ConfiguracionUsuarios',
        component: ConfiguracionUsuariosView,
        meta: {
          title: 'Configuración de Usuarios',
          requiresAdmin: true
        }
      }
    ]
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/dashboard'
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 };
  }
});

router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore();
  const toastStore = useToastStore();

  if (!authStore.sessionChecked) {
    await authStore.initSession();
  }

  const isPublicRoute = Boolean(to.meta.public);
  const isAuthenticated = authStore.isAuthenticated;

  if (!isPublicRoute && !isAuthenticated) {
    return next({ name: 'Login', query: { redirect: to.fullPath } });
  }

  if (to.name === 'Login' && isAuthenticated) {
    return next({ name: 'Dashboard' });
  }

  const requiresAdmin = to.matched.some((record) => record.meta.requiresAdmin);
  if (requiresAdmin && !authStore.isAdmin) {
    toastStore.warning(
      'Acceso Restringido',
      `El módulo "${to.meta.title || 'Solicitado'}" es exclusivo para el perfil Administrador.`
    );
    return next({ name: 'Dashboard' });
  }

  if (to.meta.title) {
    document.title = `${to.meta.title} | IREMUJER Estadísticas`;
  }

  next();
});

export default router;
