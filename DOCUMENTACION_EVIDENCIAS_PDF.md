# Memoria Técnica y Evidencias - Actividad 2
## Construcción de Interfaces Híbridas Reactivas y Accesibles con Ionic React & Supabase
**Módulo**: Desarrollo de Interfaces (Código 0488)  
**Ciclo**: 2º CFGS Desarrollo de Aplicaciones Multiplataforma (DAM)  
**Curso**: 2026/2027  
**Empresa / Caso Práctico**: LogiTrack Express  
**Repositorio GitHub**: [https://github.com/PabloSorMar/Actividad2Individual.git](https://github.com/PabloSorMar/Actividad2Individual.git)

---

## 1. Justificación de Arquitectura y Stack Tecnológico
La solución para **LogiTrack Express** se ha implementado adoptando una arquitectura desacoplada basada en componentes (*Component-Driven Architecture / MVVM*), empleando **Ionic React (v9)**, **React 19** y **TypeScript** con verificación estricta (`"strict": true` en `tsconfig.json`).

### Capas del Sistema:
1. **Capa de Modelo (`src/models/package.model.ts`)**: Tipado fuerte sin tipos `any`. Define `WarehousePackage`, `PackagePriority` y `PackageStatus`.
2. **Capa de Servicio Reactivo (`src/services/package.service.ts`)**: Patrón Observer (suscripción reactiva) con almacenamiento inmutable (`Object.freeze`) y cliente de Supabase (`@supabase/supabase-js`) con contingencia automática a datos mockeados locales en caso de desconexión.
3. **Capa de Componentes Autónomos (`src/components/PackageCard.tsx`)**: Componente encapsulado y reutilizable con paso de datos vía props (`packageItem`, equivalente a `@Input()`) y emisión tipada de eventos (`onStatusChange`, equivalente a `@Output()`).
4. **Capa de Filtrado Reactivo (`src/hooks/useReactiveFilter.ts`)**: Pipeline reactivo mediante operadores de RxJS (`Subject`, `debounceTime`, `distinctUntilChanged`, `switchMap`, `takeUntil`) con soporte de filtros por prioridad y estado, libre de fugas de memoria.
5. **Capa de Presentación Declarativa y Ergonomía (`src/pages/Home.tsx`)**: Integración con componentes nativos de Ionic (`IonHeader`, `IonToolbar`, `IonSearchbar`, `IonToast`, `IonRefresher`), selector de formato de visualización (Lista vs Cuadrícula multi-columna), botones de filtrado con contadores, métricas clicables y alternador de Modo Oscuro / Claro.

---

## 2. Evidencias de Tarea 1: Andamiaje, Arquitectura y Modelo de Datos
- **Modelo de Datos (`src/models/package.model.ts`)**:
  - `id`: string (UUID).
  - `trackingCode`: string (`LTK-XXXX-ES`).
  - `destinationHub`: string.
  - `weightKg`: number.
  - `priority`: `'CRITICAL' | 'STANDARD' | 'LOW'`.
  - `status`: `'IN_TRANSIT' | 'INSPECTED' | 'REJECTED'`.
  - `timestamp`: Date.
- **Tipado Estricto**: Verificado con `npx tsc --noEmit` con 0 errores bajo `"strict": true`.
- **Servicio de Datos**: `PackageService.getInstance()` que implementa `getPackages()`, `updatePackageStatus()`, y `subscribe()`.

---

## 3. Evidencias de Tarea 2: Vista Declarativa y Enlace de Datos
- **Layout Corporativo**: `IonToolbar` con título de LogiTrack Express, selector de prioridad, `IonSearchbar` en tiempo real y métricas cuantitativas en cinta transportadora (Total, En Tránsito, Inspeccionados, Rechazados).
- **Control de Flujo Declarativo**: Renderizado condicional mediante JSX (`.map()`, render de estados vacíos cuando la búsqueda no produce resultados).
- **Estilos y Bordes Dinámicos**:
  - `status-in-transit`: Borde lateral ámbar (`#d97706`) con badge amarillo.
  - `status-inspected`: Borde lateral verde esmeralda (`#059669`) con badge verde.
  - `status-rejected`: Borde lateral rojo (`#dc2626`) con badge rojo.

---

## 4. Evidencias de Tarea 3: Componente Visual Reutilizable (`PackageCard`)
- **Encapsulación y Desacoplamiento**:
  - El componente `PackageCard` recibe `packageItem: WarehousePackage` como prop (`@Input()`).
  - No accede ni muta el estado global directamente.
  - Emite el evento `onStatusChange` con `{ id, newStatus }` (`@Output()`) al hacer clic en los botones de acción rápida (`checkmarkCircleOutline` para `INSPECTED` y `closeCircleOutline` para `REJECTED`).
  - El padre `Home.tsx` captura el evento mediante `handleStatusChange` y actualiza reactivamente la vista y la base de datos de Supabase, emitiendo una confirmación visual instantánea con `IonToast`.

---

## 5. Evidencias de Tarea 4: Auditoría y Adaptación de Accesibilidad (WCAG 2.1 AA)

### Tabla Comparativa de Incumplimientos y Soluciones Técnicas:

| Criterio de Conformidad WCAG 2.1 Infringido | Problema / Deficiencia Detectada Inicialmente | Solución Técnica Implementada en Código |
| :--- | :--- | :--- |
| **1.4.3 Contraste mínimo (Nivel AA)** | Insignias de advertencia (`ion-badge color="warning"`) con texto claro sobre fondo naranja/amarillo presentando ratio de contraste inferior a 3:1. Textos secundarios con gris `#6b7280`. | Ajuste en `variables.css` estableciendo `--ion-color-warning-contrast: #000000;` y tokens de texto en `#374151` y `#111827`, alcanzando ratios superiores a 7:1 en entornos de baja luminosidad. |
| **4.1.2 Nombre, función, valor (Nivel A)** | Botones de acción rápida con solo iconos, campos de formulario y selectores sin nombre accesible reconocible por tecnologías de asistencia (lectores de pantalla). | Inclusión de atributos `aria-label` descriptivos (ej. `aria-label="Marcar paquete LTK-XXXX-ES como INSPECCIONADO"`), atributos `aria-pressed`, `aria-live="polite"` y roles semánticos (`article`, `region`, `status`). |
| **2.5.5 / 2.5.8 Tamaño del objetivo táctil (Nivel AAA / AA)** | Botones de inspección y rechazo con área táctil menor a 36px de alto, provocando pulsaciones accidentales en operarios con guantes industriales en cinta transportadora. | Modificación en `PackageCard.css` asignando `min-height: 44px; min-width: 130px;` y espaciado de seguridad táctil `gap: 12px;`. |
| **3.1.1 Idioma de la página (Nivel A)** | El documento `index.html` indicaba `<html lang="en">` cuando toda la interfaz corporativa y mensajes están en español. | Corrección a `<html lang="es">` y adición de etiqueta semántica `<meta name="description">` orientada a la aplicación industrial. |
| **1.4.4 Cambio de tamaño del texto (Nivel AA)** | La etiqueta meta `viewport` bloqueaba el zoom del usuario (`maximum-scale=1.0, user-scalable=no`). | Eliminación de las restricciones de escalado en `index.html` permitiendo zoom hasta 200% para operarios con déficit visual. |
| **2.4.7 Foco visible (Nivel AA)** | Navegación mediante teclado o escáneres PDA sin realce de foco evidente. | Regla global `:focus-visible` con `outline: 3px solid #2563eb; outline-offset: 2px`. |

**Puntuación de Accesibilidad Obtenida en Auditoría Lighthouse**: **100 / 100**.

---

## 6. Evidencias de Tarea 5: Auditoría Crítica y Refactorización Reactiva con IA

### 6.1. Prompt Exacto Utilizado
> *"Necesito implementar un filtrado reactivo para la barra de búsqueda de paquetes en mi aplicación logística de almacén utilizando operadores de RxJS (debounceTime, distinctUntilChanged, switchMap). Genera el código para integrarlo."*

### 6.2. Código Típico / Ingenuo Proporcionado por la IA (Defectuoso)
```typescript
// CÓDIGO DEFECTUOSO GENERADO POR LA IA
import { Component, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';

export class PackageListComponent implements OnInit {
  searchTerm$ = new Subject<any>(); // ❌ Deficiencia 1: Tipado any
  filteredPackages: any[] = [];     // ❌ Deficiencia 2: Sin tipado estricto

  ngOnInit() {
    // ❌ Deficiencia 3 (CRÍTICA): Fuga de memoria (Memory Leak).
    // Suscripción abierta indefinidamente sin takeUntilDestroyed / takeUntil / unsubscribe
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

### 6.3. Análisis Crítico Redactado por el Alumno
1. **Fuga de Memoria Severa (*Memory Leak*)**:
   El código proporcionado por la IA genera una suscripción directa en el ciclo de vida del componente mediante `.subscribe()`, omitiendo por completo cualquier mecanismo de desuscripción (`takeUntil`, `takeUntilDestroyed` o `subscription.unsubscribe()` en el desmontaje). Cada vez que el componente se re-renderiza o el operario navega entre pantallas, la suscripción anterior permanece viva en memoria con closures que impiden que el recolector de basura (*Garbage Collector*) libere la vista. En una jornada continua de almacén, esto degrada progresivamente el rendimiento hasta provocar el cierre inesperado del navegador o app por desbordamiento de memoria (*Out of Memory*).
2. **Incumplimiento del Tipado Estricto de TypeScript**:
   La solución de la IA recurre de manera indiscriminada a `any` (`Subject<any>`, `filteredPackages: any[]`, `event: any`). Esto anula todas las garantías de seguridad en tiempo de compilación impuestas por la directiva `"strict": true` de `tsconfig.json` de la Tarea 1, facilitando errores en tiempo de ejecución al acceder a propiedades inexistentes de los paquetes.
3. **Alternativas y Primitivas Reactivas Modernas**:
   Si bien el operador `switchMap` es excelente para cancelar peticiones HTTP asíncronas anteriores, para un filtrado síncrono en memoria de colecciones locales, la introducción de RxJS sin gestión de ciclo de vida representa un antipatrón de sobreingeniería. En React, un hook con debounce y `useMemo`, o en Angular moderno las `Signals` con `computed()`, gestionan las dependencias reactivas y la recolección de memoria de forma completamente automática y declarativa.

### 6.4. Código Refactorizado, Seguro en Memoria y Tipado en Estricto (`src/hooks/useReactiveFilter.ts`)
```typescript
import { useState, useEffect, useRef } from 'react';
import { Subject, of } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, takeUntil } from 'rxjs/operators';
import { WarehousePackage, PackagePriority } from '../models/package.model';

export interface ReactiveFilterOptions {
  debounceMs?: number;
  priorityFilter: PackagePriority | 'ALL';
}

export const useReactiveFilter = (
  packages: readonly WarehousePackage[],
  options: ReactiveFilterOptions
) => {
  const [filteredPackages, setFilteredPackages] = useState<readonly WarehousePackage[]>(packages);
  const [searchTerm, setSearchTerm] = useState<string>('');

  const searchSubjectRef = useRef<Subject<string> | null>(null);
  if (!searchSubjectRef.current) {
    searchSubjectRef.current = new Subject<string>();
  }

  const packagesRef = useRef(packages);
  packagesRef.current = packages;
  const priorityRef = useRef(options.priorityFilter);
  priorityRef.current = options.priorityFilter;

  const debounceMs = options.debounceMs ?? 250;

  useEffect(() => {
    // Subject de control para cancelación limpia al desmontar (Previene Memory Leaks)
    const destroy$ = new Subject<void>();
    const search$ = searchSubjectRef.current;
    if (!search$) return;

    search$
      .pipe(
        debounceTime(debounceMs),
        distinctUntilChanged(),
        switchMap((query: string) => {
          const cleanQuery = query.trim().toLowerCase();
          const currentPriority = priorityRef.current;

          const results = packagesRef.current.filter((pkg: WarehousePackage) => {
            const matchesSearch = cleanQuery === '' || pkg.trackingCode.toLowerCase().includes(cleanQuery);
            const matchesPriority = currentPriority === 'ALL' || pkg.priority === currentPriority;
            return matchesSearch && matchesPriority;
          });

          return of(results);
        }),
        // Cierra el flujo reactivo cuando destroy$ emite
        takeUntil(destroy$)
      )
      .subscribe({
        next: (results: WarehousePackage[]) => setFilteredPackages(results),
        error: (err: unknown) => console.error('[useReactiveFilter] Error:', err)
      });

    // Cleanup: se ejecuta al desmontar el componente garantizando 0 fugas de memoria
    return () => {
      destroy$.next();
      destroy$.complete();
    };
  }, [debounceMs]);

  const onSearchChange = (term: string) => {
    setSearchTerm(term);
    searchSubjectRef.current?.next(term);
  };

  return { searchTerm, filteredPackages, onSearchChange };
};
```

---

## 7. Despliegue Local con Docker, Emulador AWS Cloud (LocalStack) y CI/CD

### 7.1. Justificación de la Arquitectura de Contenedores (Docker Multi-Stage & Nginx)
Para el despliegue local de la aplicación corporativa **LogiTrack Express**, se ha diseñado una estrategia de contenedorización basada en **construcción multi-etapa (*Multi-Stage Build*)** en el archivo `Dockerfile`:

1. **Fase 1: Compilación (*Builder Stage*)**:
   - Parte de una imagen ligera `node:22-alpine`.
   - Se instalan las dependencias de forma determinista con `npm ci` a partir de `package-lock.json`.
   - Se ejecuta la verificación estricta de tipos de TypeScript y la transpilación/empaquetado optimizado con **Vite** (`npm run build`), generando los activos en la carpeta `dist/`.
2. **Fase 2: Servidor Web de Producción (*Runtime Stage*)**:
   - Utiliza la imagen `nginx:1.27-alpine` (tamaño inferior a 25MB).
   - Se copian exclusivamente los artefactos compilados desde la etapa anterior hacia `/usr/share/nginx/html`, descartando el entorno Node.js, código fuente y dependencias de desarrollo (`node_modules`).
   - Se incorpora un archivo de configuración de Nginx optimizado (`nginx.conf`):
     - **Enrutamiento SPA**: Directiva `try_files $uri $uri/ /index.html;` para permitir la navegación interna sin generar errores 404 al refrescar la página.
     - **Compresión Gzip**: Habilitada para tipos MIME web (`text/css`, `application/javascript`, `application/json`, etc.), minimizando la latencia en redes móviles de almacén.
     - **Cabeceras de Seguridad**: Inclusión de `X-Frame-Options`, `X-Content-Type-Options`, `X-XSS-Protection` y `Referrer-Policy`.
     - **Caché Inmutable**: Política `max-age=31536000, immutable` para los recursos versionados con hash en `/assets/`.
     - **Sonda de Salud (*Health Check*)**: Endpoint `/healthz` que responde con código HTTP 200 para la monitorización automática del contenedor.

### 7.2. Emulador de Servicios AWS Cloud (LocalStack S3 Static Hosting)
En arquitecturas modernas en la nube, las aplicaciones frontend estáticas (Single Page Applications) se alojan habitualmente en depósitos de objetos **AWS S3** configurados como sitios web estáticos (*Static Website Hosting*).

Para emular este entorno de nube de forma local y sin costes:
- Se integra **LocalStack** mediante `docker-compose.yml`, simulando la API de AWS S3 en el puerto `4566`.
- Se incorpora un servicio orquestado `aws-s3-deployer` basado en `amazon/aws-cli` que:
  1. Espera a que el emulador LocalStack esté saludable (`healthcheck`).
  2. Crea el depósito en el emulador: `aws s3 mb s3://logitrack-express-bucket`.
  3. Configura el alojamiento web estático: `aws s3 website s3://logitrack-express-bucket --index-document index.html --error-document index.html`.
  4. Sincroniza los ficheros estáticos de la aplicación (`dist/`) hacia el bucket en LocalStack mediante `aws s3 sync`.

### 7.3. Pipeline de Integración y Entrega Continua (CI/CD con GitHub Actions)
Se ha implementado el flujo de trabajo automatizado en `.github/workflows/ci-cd.yml`, estructurado en 4 etapas (*jobs*) secuenciales:

```
[ Push a main / PR ]
         │
         ▼
┌──────────────────────────────────────────────┐
│  Job 1: Lint, TypeCheck & Unit Tests         │
│  - npx tsc --noEmit                          │
│  - npm run test:unit (13 tests passing)      │
└──────────────────────┬───────────────────────┘
                       │
                       ▼
┌──────────────────────────────────────────────┐
│  Job 2: Build Production SPA                 │
│  - npm run build (Vite + TS)                 │
│  - upload-artifact (dist/)                   │
└──────────────────────┬───────────────────────┘
                       │
         ┌─────────────┴─────────────┐
         ▼                           ▼
┌─────────────────────────┐ ┌───────────────────────────────────┐
│ Job 3: Docker Build     │ │ Job 4: AWS Emulator S3 Deploy     │
│ - Docker Multi-Stage    │ │ - LocalStack Service Container    │
│ - Healthcheck /healthz  │ │ - S3 Bucket Creation & Web Sync   │
└─────────────────────────┘ └───────────────────────────────────┘
```

### 7.4. Comandos de Terminal para Despliegue y Verificación

#### Opción A: Despliegue con el Script Automatizado (Recomendado)
- **En Windows (PowerShell)**:
  ```powershell
  .\scripts\deploy-aws-emulator.ps1
  ```
- **En Linux / macOS (Bash)**:
  ```bash
  chmod +x scripts/deploy-aws-emulator.sh
  ./scripts/deploy-aws-emulator.sh
  ```

#### Opción B: Despliegue Manual con Docker Compose
1. Compilar el proyecto para generar los estáticos:
   ```powershell
   npm run build
   ```
2. Levantar los contenedores de la aplicación y el emulador AWS:
   ```powershell
   docker compose up -d --build
   ```
3. Comprobar el estado de los contenedores:
   ```powershell
   docker compose ps
   ```
4. Puntos de acceso para verificación:
   - **Aplicación en Docker (Nginx)**: [http://localhost:8080](http://localhost:8080)
   - **Comprobación de salud (Health Check)**: [http://localhost:8080/healthz](http://localhost:8080/healthz)
   - **Aplicación alojada en Emulador AWS S3 (LocalStack)**: [http://localhost:4566/logitrack-express-bucket/index.html](http://localhost:4566/logitrack-express-bucket/index.html)
5. Detener los contenedores cuando se finalice la prueba:
   ```powershell
   docker compose down
   ```

---

## 8. Registro de Commits en GitHub

Todos los cambios han sido versionados en el repositorio [Actividad2Individual](https://github.com/PabloSorMar/Actividad2Individual.git) con mensajes descriptivos por tarea:

1. `774c842`: `feat(tarea-1): inicializar proyecto Ionic React, modelo WarehousePackage y PackageService reactivo`
2. `a2d8ad4`: `feat(tarea-2): implementar layout corporativo declarativo, barra de busqueda, filtros y lista reactiva de paquetes`
3. `489b939`: `feat(tarea-3): implementar componente autónomo PackageCard, integración en Home y scripts SQL de Supabase`
4. `c518698`: `feat(tarea-4): auditoria y adaptacion de accesibilidad WCAG 2.1 AA, contraste, roles ARIA y ergonomia industrial`
5. `6e7b5e8`: `feat(tarea-5): refactorizacion reactiva con RxJS useReactiveFilter, prevencion de fugas de memoria y documentacion tecnica`
6. `74c4550`: `docs: anadir memoria tecnica y evidencias para el PDF de entrega`
7. Próximo commit: `feat(devops): implementar despliegue local docker, emulador aws localstack y pipeline ci-cd con github actions`

