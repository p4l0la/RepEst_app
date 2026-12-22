# Sistema Web de Gestión y Reportes Estadísticos - IREMUJER

Frontend desarrollado en **Vue.js 3** (Composition API, `<script setup>`) y **Bootstrap 5.3**, inspirado en la agilidad operativa de **AppSheet** pero con una estética **SaaS moderna**.

---

## 🚀 Inicio Rápido

### 1. Iniciar Servidor de Desarrollo
```bash
cd Frontend
npm run dev
```
La aplicación estará disponible de inmediato en `http://localhost:5173`.

### 2. Compilar para Producción
```bash
npm run build
```

---

## 🌟 Características Implementadas

1. **Pantalla de Inicio de Sesión Split-Screen (`LoginView.vue`):**
   - Panel izquierdo vibrante con degradado institucional azul/índigo (`#4F6EF7` a `#3B5BDB`), formas flotantes decorativas y métricas institucionales.
   - Formulario limpio sobre fondo suave con accesos rápidos para alternar entre perfil **Admin** (Dra. Carmen Alvarado) y **Trabajador** (Lcda. María Mendoza).

2. **Sidebar Tipo AppSheet (`MainLayout.vue`):**
   - Fondo oscuro moderno (`#121316`) con acentos fucsia (`#F472B6`) e índigo.
   - **Acordeón jerárquico por Programas institucionales:**
     - `PROGRAMA 01: Gestión Administrativa`
     - `PROGRAMA 02: Mamá Rosa` (Actividades: `02-CASO SOCIAL`, `03-COMITÉ MUJERES`, `04-ORIEN. PSICO Y LEGAL`, `05-TALLER LEGAL/PSICO`, `07-ESPECIALIZADA`)
     - `PROGRAMA 03: Mujer Productora` (Actividades: `01-MUJER CAPTADA`, `02-DONACIONES ECONÓMICAS`, `03-ENCUENTROS`, `04-ACTIVIDADES`)
     - `PROGRAMA 04` y `PROGRAMA 05`.
   - Badges con conteo dinámico de reportes registrados por actividad.
   - Tarjeta inferior con avatar de usuario, rol actual, conmutador rápido de rol y botón para cerrar sesión.

3. **Vista de Actividad con CRUD Tipo AppSheet (`ActividadCrudView.vue`):**
   - Cabecera con degradado suave pastel (lavanda / rosa / azul claro) con switch entre vista **Tabla** y **Tarjetas**.
   - **4 Tarjetas KPI Superiores:** Total Ejecutado (Beneficiarias), Reportes Registrados, Entregados en Físico (Validados) y Pendientes por Papel.
   - **Barra de Filtros Tipo Píldora (Pills):** Pestañas con contador interactivo (`Todos`, `Pendientes`, `Entregados`), búsqueda en tiempo real y selectores en cascada (*Municipio -> Parroquia -> Comuna*).
   - **Lógica de Estado Físico con 1 Clic:**
     - Si el rol activo es **Admin**, al hacer clic sobre el badge `PENDIENTE`, cambia inmediatamente a `ENTREGADO` y registra la fecha de recepción física en oficina.
     - Si el rol es **Trabajador**, el estado es de solo lectura y se protege contra modificaciones no autorizadas.

4. **Modal Formulario Dinámico (`ReporteModalForm.vue`):**
   - Selectores territoriales en cascada para los municipios y parroquias del Estado Lara (Iribarren, Palavecino, Torres, Morán, Jiménez...).
   - **Campos dinámicos según la actividad:**
     - Para *04-ORIEN. PSICO Y LEGAL*: selector de Área y Tipología del caso.
     - Para *02-DONACIONES*: tipo de insumo productivo, cédula y nombre del emprendimiento.
     - Para *05-TALLER*: tema de la jornada y espacio receptor.
   - Control de rol: el campo estado solo es visible y editable para **Admin**; para el Trabajador se asigna automáticamente como `PENDIENTE`.

5. **Sistema de Toasts Personalizados (`ToastContainer.vue`):**
   - Alertas flotantes en esquina superior derecha con bordes coloreados, íconos circulares y temporizador automático.

6. **Dashboard Diferenciado por Rol (`DashboardView.vue`):**
   - **Admin:** Métricas vibrantes, barras de cumplimiento de metas físicas por programa, feed de actividad reciente en tiempo real y desglose municipal.
   - **Trabajador:** Portal de autoservicio con acumulado del mes y lista prioritaria de reportes pendientes que debe consignar en papel.

---

## 🔌 Conexión con Supabase
El archivo `src/services/supabase.js` incluye una capa de abstracción:
- Funciona al instante en **Modo Reactivo Local** con persistencia en `localStorage`.
- Para conectar a una base de datos Supabase remota, crea el archivo `.env` en `Frontend/`:
```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-anon-public-key
```
