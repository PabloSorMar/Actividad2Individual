# LogiTrack Express - Actividad 2 Individual (Desarrollo de Interfaces)

Aplicación móvil/tablet híbrida desarrollada con **Ionic React**, **TypeScript** y conexión a base de datos en tiempo real mediante **Supabase API** (con modo de contingencia reactivo en memoria / mock data).

Diseñada para operarios de almacén logístico en cinta transportadora para la recepción, inspección técnica y clasificación de paquetes en entornos industriales de baja luminosidad.

---

## 🛠️ Stack Tecnológico

- **Framework**: Ionic React v9 + React 19
- **Bundler & Tooling**: Vite 8 + TypeScript (con `strict: true` en `tsconfig.json`)
- **Estilos & Ergonomía**: Ionic Components + CSS Custom Properties adaptados a WCAG 2.1 AA
- **Librería Reactiva**: RxJS (`Subject`, `debounceTime`, `distinctUntilChanged`, `switchMap`, `takeUntil`)
- **Base de Datos & Backend**: Supabase PostgreSQL REST API (`@supabase/supabase-js`)
- **Testing**: Vitest + React Testing Library (13 pruebas unitarias completas)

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

### Tarea 4: Auditoría y Adaptación de Accesibilidad (WCAG 2.1 AA) y Ergonomía
- **Diagnóstico y Corrección de Incumplimientos Normativos**:
  1. **WCAG 3.1.1 (Idioma de la página)**: Corrección en `index.html` de `<html lang="en">` a `<html lang="es">`.
  2. **WCAG 1.4.4 (Cambio de tamaño de texto / Zoom)**: Eliminación de `user-scalable=no, maximum-scale=1.0` en el viewport para permitir a usuarios con dificultades visuales ampliar la interfaz hasta un 200%.
  3. **WCAG 1.4.3 (Contraste Mínimo)**: Ajuste de colores en `--ion-color-warning-contrast: #000000`, textos de detalle en `#374151` y fondos de estado con ratios superiores a 4.5:1 para texto normal y 3:1 para gráficos/bordes en condiciones de baja luminosidad.
  4. **WCAG 4.1.2 (Nombre, función, valor)**: Atributos `aria-label`, `role="region"`, `role="article"` y `role="status"` en tarjetas, botones de acción rápida, barra de búsqueda y selector.
  5. **WCAG 2.5.5 / 2.5.8 (Tamaño del objetivo táctil - Touch Target)**: Botones con tamaño táctil mínimo de `44px` de alto por `130px` de ancho y espaciado de 12px para evitar pulsaciones erróneas en operarios que utilizan guantes de almacén.
  6. **WCAG 2.4.7 (Foco Visible)**: Estilos globales `:focus-visible` con borde de alto contraste (`outline: 3px solid #3b82f6`) para navegación mediante teclado o terminales PDA/pistolas láser.

| Criterio WCAG Infringido | Deficiencia Inicial Detectada | Solución Técnica Implementada |
| :--- | :--- | :--- |
| **1.4.3 Contraste mínimo (AA)** | Insignias de advertencia y textos secundarios de detalle con contraste < 3.5:1 sobre fondo claro/oscuro. | Definición de tokens en `variables.css` con contraste > 7:1 y `--ion-color-warning-contrast: #000000`. |
| **4.1.2 Nombre, función, valor (A)** | Botones interactivos y selector de prioridad sin etiquetado descriptivo para lectores de pantalla. | Adición de `aria-label`, `aria-pressed`, `aria-live="polite"` y roles semánticos (`article`, `region`, `status`). |
| **2.5.5 / 2.5.8 Tamaño del objetivo táctil (AAA/AA)** | Botones de inspección y rechazo con altura < 36px, propensos a toques accidentales con guantes de almacén. | Establecimiento de `min-height: 44px` en `.quick-action-btn` y separación ergonómica `gap: 12px`. |
| **3.1.1 Idioma de la página (A)** | Atributo `lang="en"` por defecto en plantilla Ionic en lugar de español. | Modificación de `<html lang="es">` y adición de `<meta name="description">` en `index.html`. |
| **2.4.7 Foco visible (AA)** | Ausencia de indicador de foco claro al navegar con teclado o lectores industriales de códigos de barra. | Implementación global de selector `:focus-visible` con `outline: 3px solid #2563eb; outline-offset: 2px`. |

### Tarea 5: Interacción con IA - Auditoría Crítica y Refactorización Reactiva
- **Prompt Utilizado**:
  > *"Necesito implementar un filtrado reactivo para la barra de búsqueda de paquetes en mi aplicación logística de almacén utilizando operadores de RxJS (debounceTime, distinctUntilChanged, switchMap). Genera el código para integrarlo."*

- **Código Típico Defectuoso Proporcionado por la IA**:
  ```typescript
  // CÓDIGO INGENUO GENERADO POR IA (DEFECTUOSO):
  import { Component, OnInit } from '@angular/core';
  import { Subject } from 'rxjs';
  import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';

  export class PackageListComponent implements OnInit {
    searchTerm$ = new Subject<any>(); // ❌ VIOLACIÓN 1: Tipado 'any'
    filteredPackages: any[] = [];     // ❌ VIOLACIÓN 2: Rompe strict: true

    ngOnInit() {
      // ❌ VIOLACIÓN 3 (CRÍTICA): Fuga de memoria (Memory Leak).
      // Se suscribe directamente sin takeUntilDestroyed / takeUntil / unsubscribe.
      this.searchTerm$.pipe(
        debounceTime(300),
        distinctUntilChanged(),
        switchMap(term => this.packageService.search(term))
      ).subscribe(data => {
        this.filteredPackages = data;
      });
    }

    onSearch(event: any) {
      this.searchTerm$.next(event.target.value);
    }
  }
  ```

- **Análisis Crítico Técnico del Código de la IA**:
  1. **Fugas de Memoria Gravísimas (*Memory Leaks*)**: La suscripción creada en el ciclo de vida del componente no se cancela nunca al destruirse o desmontarse el componente. Los closures del `.subscribe()` retienen referencias vivas en memoria del componente y del DOM, acumulando suscripciones zombi cada vez que la vista se navega o se re-renderiza. En React o Angular, esto consume la RAM del dispositivo industrial hasta colgarlo.
  2. **Violación del Tipado Estricto de TypeScript**: La IA recurrió a `any` en `Subject<any>`, `event: any` y `filteredPackages: any[]`, violando la regla `"strict": true` estipulada en la Tarea 1 y anulando el autocompletado y la verificación estática de errores.
  3. **Control de Concurrencia y Reactividad**: Aunque `switchMap` cancela la proyección asíncrona anterior, si no se emite un valor inicial o no se limpia el `Subject`, pueden ocurrir condiciones de carrera. Además, para filtrado sincrónico local, las primitivas de reactividad modernas (`useMemo` con debounced state en React o Signals `computed()` en Angular) son más idiomáticas, limpias y libres de fugas por diseño.

- **Solución Refactorizada e Integrada**:
  - Implementación del hook `useReactiveFilter` (`src/hooks/useReactiveFilter.ts`):
    - Utiliza `Subject<string>` estrictamente tipado.
    - Operador `takeUntil(destroy$)` enlazado a la función de limpieza (`cleanup`) de `useEffect` para garantizar el cierre y recolección de basura (*Garbage Collection*) de la suscripción.
    - Tipado 100% estricto con `WarehousePackage` y `PackagePriority`.
    - 4 pruebas unitarias dedicadas en `src/hooks/useReactiveFilter.test.ts` que demuestran la prevención de fugas y el filtrado por debounce.

---

## 🗄️ Guía Paso a Paso para Conectar Supabase

Para conectar tu propia base de datos en la nube de Supabase, sigue estos sencillos pasos:

### 1. Crear una Cuenta y un Proyecto en Supabase
1. Accede a [https://supabase.com/](https://supabase.com/) e inicia sesión.
2. Haz clic en **"New Project"**.
3. Selecciona tu organización, introduce un nombre para el proyecto (por ejemplo `logitrack-db`) y una contraseña segura para la base de datos.
4. Elige una región cercana (por ejemplo `Central EU (Frankfurt)`).
5. Haz clic en **"Create new project"** y espera a que se complete el aprovisionamiento.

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
4. Ve a la pestaña **Table Editor** -> `packages` para verificar que los registros iniciales se han insertado correctamente.

### 4. Obtener las Claves de la API
1. En el menú lateral izquierdo, ve a **Project Settings** (icono de engranaje) -> **API** (o **Data API**).
2. Localiza los siguientes dos valores:
   - **Project URL**: (ej. `https://xyzcompany.supabase.co`)
   - **Project API keys** -> clave **`anon` / `public`**: (un token que empieza por `eyJ...` o `sb_publishable_...`)

### 5. Configurar el archivo `.env` en el Proyecto
1. En la raíz de este proyecto, edita el archivo `.env`:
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

> **Nota de Resiliencia**: Si dejas las variables de entorno sin configurar o se interrumpe la conexión a internet, la aplicación continuará funcionando en modo **"Local Mock"** sin fallar, permitiendo probar toda la reactividad de las 5 Tareas.

---

## 🧪 Pruebas Unitarias y Verificación

Para ejecutar la suite de pruebas unitarias (13 tests pasando que verifican el modelo, servicio, componentes, reactividad con RxJS y desuscripción segura):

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

---

## 🐳 Despliegue Local con Docker y Emulador AWS (LocalStack)

El proyecto incluye soporte completo para contenedorización y emulación de servicios en la nube de AWS (S3 Static Website Hosting) sin incurrir en costes:

### 1. Despliegue Automatizado con un solo comando

- **En Windows (PowerShell)**:
  ```powershell
  .\scripts\deploy-aws-emulator.ps1
  ```
- **En Linux / macOS (Bash)**:
  ```bash
  chmod +x scripts/deploy-aws-emulator.sh
  ./scripts/deploy-aws-emulator.sh
  ```

### 2. Despliegue Manual con Docker Compose

```powershell
# 1. Compilar los artefactos de producción
npm run build

# 2. Construir la imagen y levantar los contenedores
docker compose up -d --build

# 3. Comprobar el estado de los servicios
docker compose ps
```

### 3. Puntos de Acceso para Pruebas

- **Aplicación Web en Docker (Nginx Alpine)**: [http://localhost:8080](http://localhost:8080)
- **Endpoint de Salud (Health Check)**: [http://localhost:8080/healthz](http://localhost:8080/healthz)
- **Aplicación alojada en Emulador AWS S3 (LocalStack)**: [http://localhost:4566/logitrack-express-bucket/index.html](http://localhost:4566/logitrack-express-bucket/index.html)

Para detener los contenedores:
```powershell
docker compose down
```

---

## 🚀 Pipeline de CI/CD (GitHub Actions)

El archivo [`.github/workflows/ci-cd.yml`](.github/workflows/ci-cd.yml) automatiza en cada push o pull request:
1. **Quality Check**: Chequeo estricto de tipos con TypeScript (`tsc --noEmit`) y ejecución de pruebas unitarias (`vitest`).
2. **Build Production**: Empaquetado de producción con Vite y archivado del directorio `dist/`.
3. **Docker Build**: Construcción de la imagen Docker multi-etapa y verificación del endpoint `/healthz`.
4. **AWS Emulator S3 Deploy**: Despliegue y sincronización simulada en un contenedor LocalStack en el entorno CI.

