# LogiTrack Express - Actividad 2 Individual (Desarrollo de Interfaces)

Aplicación móvil/tablet híbrida desarrollada con **Ionic React**, **TypeScript** y conexión a base de datos en tiempo real mediante **Supabase API** (con modo de contingencia en memoria / mock data).

Diseñada para operarios de almacén logístico en cinta transportadora para la recepción, inspección técnica y clasificación de paquetes.

---

## 🛠️ Stack Tecnológico

- **Framework**: Ionic React v9 + React 19
- **Bundler & Tooling**: Vite 8 + TypeScript (con `strict: true` en `tsconfig.json`)
- **Estilos**: Ionic Components + CSS Custom Properties adaptados a WCAG 2.1 AA
- **Base de Datos & Backend**: Supabase PostgreSQL REST API (`@supabase/supabase-js`)
- **Testing**: Vitest + React Testing Library

---

## 📋 Tareas Implementadas

### Tarea 1: Andamiaje, Arquitectura y Modelo de Datos
- Inicialización del proyecto Ionic React con TypeScript en modo estricto (`strict: true`).
- Definición de la interfaz `WarehousePackage` en `src/models/package.model.ts` (y exportación compatible en `src/app/models/package.model.ts`):
  - `id`: UUID.
  - `trackingCode`: formato estricto `LTK-XXXX-ES`.
  - `destinationHub`: string.
  - `weightKg`: number.
  - `priority`: `'CRITICAL' | 'STANDARD' | 'LOW'`.
  - `status`: `'IN_TRANSIT' | 'INSPECTED' | 'REJECTED'`.
  - `timestamp`: Date.
- Implementación del servicio reactivo `PackageService` (`src/services/package.service.ts` y `src/app/services/package.service.ts`) con gestión inmutable del estado, patrón Observer (suscripción reactiva) y capa de abstracción para conectar con Supabase o fallback a datos mockeados.

### Tarea 2: Construcción de la Vista Declarativa y Enlace de Datos
- Layout corporativo "LogiTrack Express" en `src/pages/Home.tsx` y `src/pages/Home.css`.
- Cabecera con `IonHeader`, `IonToolbar`, logotipo y chip indicador del origen de datos (`Supabase API` o `Local Mock`).
- Barra de herramientas con selector de prioridad (`IonSelect`).
- Búsqueda en tiempo real por código de seguimiento con `IonSearchbar` (debounce reactivo).
- Barra de métricas de cinta de paquetes (Total, En tránsito, Inspeccionados, Rechazados).
- Lista declarativa y estado vacío informativo (`@empty`) cuando ningún paquete coincide con los filtros.
- Bordes dinámicos condicionales según el estado del paquete (naranja para `IN_TRANSIT`, verde para `INSPECTED`, rojo para `REJECTED`).

### Tarea 3: Desarrollo de un Componente Visual Reutilizable (`PackageCard`)
- Creación del componente autónomo `PackageCard` (`src/components/PackageCard.tsx`):
  - Recibe el paquete mediante prop tipada (`packageItem: WarehousePackage`, equivalente a `@Input()`).
  - Emite el evento de cambio de estado `onStatusChange` con `{ id, newStatus }` (equivalente a `@Output()`).
  - Botones de acción rápida con componentes de Ionic (`IonButton`) con iconos `checkmarkCircleOutline` (Inspeccionar) y `closeCircleOutline` (Rechazar).
- Desacoplamiento total: el componente hijo no accede directamente al servicio ni muta el estado global, sino que delega la actualización al componente contenedor (`Home.tsx`).
- Feedback visual instantáneo al operario mediante `IonToast`.

---

## 🗄️ Guía Paso a Paso para Conectar Supabase

Para conectar tu propia base de datos en la nube de Supabase, sigue estos sencillos pasos:

### 1. Crear una Cuenta y un Proyecto en Supabase
1. Accede a [https://supabase.com/](https://supabase.com/) e inicia sesión (puedes usar tu cuenta de GitHub).
2. Haz clic en **"New Project"**.
3. Selecciona tu organización, introduce un nombre para el proyecto (por ejemplo `logitrack-db`) y una contraseña segura para la base de datos.
4. Elige una región cercana (por ejemplo `Central EU (Frankfurt)` o `West EU (London)`).
5. Haz clic en **"Create new project"** y espera unos momentos a que se complete el aprovisionamiento.

### 2. Crear la Tabla y las Políticas de Seguridad (SQL)
1. En el menú lateral izquierdo de tu panel de Supabase, pulsa sobre el icono **SQL Editor**.
2. Haz clic en **"New query"**.
3. Abre el archivo [`supabase/schema.sql`](supabase/schema.sql) de este repositorio, copia todo su contenido y pégalo en el editor SQL de Supabase.
4. Pulsa el botón **Run** (o presiona `Ctrl + Enter`).
   - Esto creará la tabla `packages` con las columnas, restricciones de formato (`LTK-XXXX-ES`), índices y políticas RLS para lectura y actualización pública mediante la anon key.

### 3. Insertar los Registros Iniciales (Seed Data)
1. En el mismo **SQL Editor**, crea una nueva consulta (**"New query"**).
2. Abre el archivo [`supabase/seed.sql`](supabase/seed.sql) de este repositorio, copia su contenido y pégalo.
3. Pulsa el botón **Run**.
4. Puedes ir a la pestaña **Table Editor** -> `packages` para verificar que los registros iniciales se han insertado correctamente.

### 4. Obtener las Claves de la API
1. En el menú lateral izquierdo, ve a **Project Settings** (icono de engranaje) -> **API** (o en la barra superior en **Project Settings** -> **Data API**).
2. Localiza los siguientes dos valores:
   - **Project URL**: (ej. `https://xyzcompany.supabase.co`)
   - **Project API keys** -> clave **`anon` / `public`**: (un token JWT largo que empieza por `eyJ...`)

### 5. Configurar el archivo `.env` en el Proyecto
1. En la raíz de este proyecto, crea o edita el archivo `.env` (puedes guiarte por `.env.example`):
   ```env
   VITE_SUPABASE_URL=https://tu-proyecto-id.supabase.co
   VITE_SUPABASE_ANON_KEY=tu-anon-key-aqui
   ```
2. Guarda el archivo.

### 6. Ejecutar la Aplicación
1. Reinicia el servidor de desarrollo:
   ```bash
   npm run dev
   # o bien:
   npx ionic serve
   ```
2. Al abrir la aplicación en el navegador, verás que el chip superior cambia automáticamente de color a verde y muestra **"Supabase API"**, indicando que las consultas y las actualizaciones de estado ahora se sincronizan directamente con tu base de datos en la nube.

> **Nota de Resiliencia**: Si dejas las variables de entorno sin configurar o se interrumpe la conexión a internet, la aplicación continuará funcionando en modo **"Local Mock"** sin fallar, permitiendo probar toda la reactividad de las Tareas 1, 2 y 3.

---

## 🧪 Pruebas Unitarias

Para ejecutar la suite de pruebas unitarias (9 tests pasando que verifican el modelo, servicio, página principal y componente reutilizable):

```bash
npm run test:unit
```

Para verificar el tipado estricto con TypeScript:

```bash
npx tsc --noEmit
```

Para compilar para producción:

```bash
npm run build
```
