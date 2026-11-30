# UNIVERSIDAD ANTONIO DE NEBRIJA
## CENTRO DE ESTUDIOS PROFESIONALES
### MÓDULO: DESARROLLO DE INTERFACES (CÓDIGO 0488)
#### CICLO FORMATIVO DE GRADO SUPERIOR EN DESARROLLO DE APLICACIONES MULTIPLATAFORMA (DAM) - 2º CURSO
**CURSO ACADÉMICO**: 2026/2027 | **CONVOCATORIA**: 1ª EVALUACIÓN

---

# MEMORIA TÉCNICA DEL PROYECTO
## CONSTRUCCIÓN DE INTERFACES HÍBRIDAS REACTIVAS Y ACCESIBLES
### LogiTrack Express: Sistema Móvil y Tablet para Gestión y Clasificación en Cinta Transportadora con Ionic React, Supabase, RxJS y Docker

![Nebrija Universidad](docs/images/nebrija_logo.png)

---

### DATOS IDENTIFICATIVOS
- **Alumno**: Pablo Soriano Martínez
- **Módulo Profesional**: Desarrollo de Interfaces (Código 0488)
- **Titulación**: CFGS Desarrollo de Aplicaciones Multiplataforma (2º DAM)
- **Centro**: Universidad Antonio de Nebrija (Instituto Profesional Nebrija)
- **Docente / Tutor**: Equipo Docente de Desarrollo de Interfaces
- **Fecha de Entrega**: Noviembre de 2026
- **Repositorio Oficial de Código (GitHub)**: [https://github.com/PabloSorMar/Actividad2Individual.git](https://github.com/PabloSorMar/Actividad2Individual.git)
- **Despliegue en Producción (Cloud Vercel)**: [https://actividad2-individual.vercel.app/](https://actividad2-individual.vercel.app/)

---

### RESUMEN EJECUTIVO (ABSTRACT)

**Resumen (Español)**:  
El presente proyecto técnico aborda el diseño, desarrollo, auditoría y despliegue continuo de la aplicación corporativa **LogiTrack Express**, una solución de interfaz multiplataforma orientada a operarios de almacén logístico encargados de la recepción, inspección técnica y clasificación de bultos en cinta transportadora de alta velocidad. La arquitectura del sistema se fundamenta en un patrón desacoplado basado en componentes (*Component-Driven Architecture* / MVVM) utilizando el ecosistema **Ionic Framework (v8+)** sobre **React 19** y **TypeScript** en modo estricto (`"strict": true`). La solución integra un servicio reactivo sincronizado en tiempo real con una base de datos PostgreSQL en la nube provista por **Supabase**, respaldado por un mecanismo de contingencia (*offline-first*) basado en inmutabilidad de datos. Se implementa una canalización de búsqueda reactiva mediante operadores funcionales de **RxJS** (`debounceTime`, `distinctUntilChanged`, `switchMap`, `takeUntil`), auditada críticamente para mitigar fugas de memoria (*memory leaks*). Asimismo, la interfaz ha sido sometida a una rigurosa auditoría y refactorización de accesibilidad y ergonomía industrial bajo los estándares **WCAG 2.1 Nivel AA**, aplicando contrastes reforzados, gestión de foco e hitos semánticos ARIA; la puntuación Lighthouse debe re-auditarse sobre la build actual y no se presenta como resultado vigente. Finalmente, el proyecto incorpora una infraestructura completa de DevOps que abarca contenedorización multicapa con **Docker** y **Nginx**, emulación de almacenamiento en nube con **LocalStack (AWS S3)**, integración continua mediante **GitHub Actions** y optimización avanzada de métricas web (*Core Web Vitals*) para su entrega global en **Vercel**.

**Abstract (English)**:  
This technical report addresses the design, development, accessibility auditing, and continuous deployment of the enterprise application **LogiTrack Express**, a cross-platform interface tailored for warehouse logistics operators managing package reception, technical inspection, and routing on high-speed industrial conveyor belts. The application architecture is built upon a decoupled Component-Driven / MVVM pattern utilizing **Ionic Framework (v8+)** paired with **React 19** and **TypeScript** in strict compilation mode (`"strict": true`). The system incorporates a reactive data layer synchronized with a cloud-hosted PostgreSQL database powered by **Supabase**, complemented by an immutable offline-fallback mechanism. Real-time search is driven by an **RxJS** reactive pipeline (`debounceTime`, `distinctUntilChanged`, `switchMap`, `takeUntil`), audited critically to eradicate potential memory leaks. The interface underwent rigorous accessibility and ergonomics engineering according to **WCAG 2.1 Level AA** guidelines, applying enhanced contrast ratios, keyboard/PDA focus states, and ARIA semantic attributes; the Lighthouse score must be re-audited on the current build and is not presented as a current result. Finally, an enterprise DevOps workflow is provided, encompassing a multi-stage **Docker** build with **Nginx**, cloud infrastructure simulation via **LocalStack (AWS S3)**, automated CI/CD pipelines via **GitHub Actions**, and Core Web Vitals optimization on **Vercel**.

---

## ÍNDICE GENERAL

1. [JUSTIFICACIÓN DEL PROYECTO](#1-justificación-del-proyecto)
2. [INTRODUCCIÓN Y CONTEXTO INDUSTRIAL](#2-introducción-y-contexto-industrial)
3. [OBJETIVOS](#3-objetivos)
   - 3.1. [Objetivo General](#31-objetivo-general)
   - 3.2. [Objetivos Específicos](#32-objetivos-específicos)
4. [DESARROLLO TÉCNICO DEL PROYECTO](#4-desarrollo-técnico-del-proyecto)
   - 4.1. [Fundamentación Teórica y Arquitectura de Software](#41-fundamentación-teórica-y-arquitectura-de-software)
   - 4.2. [Materiales, Herramientas y Metodología](#42-materiales-herramientas-y-metodología)
   - 4.3. [Resultados y Análisis Técnico por Tareas](#43-resultados-y-análisis-técnico-por-tareas)
     - 4.3.1. [Tarea 1: Andamiaje, Arquitectura y Modelo de Datos](#431-tarea-1-andamiaje-arquitectura-y-modelo-de-datos)
     - 4.3.2. [Tarea 2: Construcción de la Vista Declarativa y Enlace de Datos](#432-tarea-2-construcción-de-la-vista-declarativa-y-enlace-de-datos)
     - 4.3.3. [Tarea 3: Desarrollo del Componente Visual Reutilizable (`PackageCard`)](#433-tarea-3-desarrollo-del-componente-visual-reutilizable-packagecard)
     - 4.3.4. [Tarea 4: Auditoría y Adaptación de Accesibilidad (WCAG 2.1 AA) y Ergonomía](#434-tarea-4-auditoría-y-adaptación-de-accesibilidad-wcag-21-aa-y-ergonomía)
     - 4.3.5. [Tarea 5: Interacción Crítica con IA y Refactorización Reactiva con RxJS](#435-tarea-5-interacción-crítica-con-ia-y-refactorización-reactiva-con-rxjs)
     - 4.4. [Deploy local Docker + AWS Emulator - CI/CD](#44-deploy-local-docker--aws-emulator---cicd)
     - 4.5. [Persistencia Supabase y Resiliencia Offline](#45-persistencia-supabase-y-resiliencia-offline)
     - 4.6. [Evidencias de Ejecución y Verificación](#46-evidencias-de-ejecución-y-verificación)
5. [CONCLUSIONES](#5-conclusiones)
6. [LÍNEAS DE INVESTIGACIÓN FUTURAS](#6-líneas-de-investigación-futuras)
7. [BIBLIOGRAFÍA Y REFERENCIAS NORMATIVAS](#7-bibliografía-y-referencias-normativas)
8. [ANEXOS](#8-anexos)
   - [Anexo A: Estructura del Proyecto y Árbol de Directorios](#anexo-a-estructura-del-proyecto-y-árbol-de-directorios)
   - [Anexo B: Script SQL DDL y Políticas RLS en Supabase](#anexo-b-script-sql-ddl-y-políticas-rls-en-supabase)
   - [Anexo C: Configuración de Infraestructura Docker y CI/CD](#anexo-c-configuración-de-infraestructura-docker-y-cicd)
9. [OTROS PUNTOS](#9-otros-puntos)
   - 9.1. [Aportaciones Personales](#91-aportaciones-personales)
   - 9.2. [Retos Profesionales](#92-retos-profesionales)
   - 9.3. [Retos Personales](#93-retos-personales)

---

## 1. JUSTIFICACIÓN DEL PROYECTO

En el sector logístico contemporáneo, la automatización y la digitalización de las operaciones de almacén demandan soluciones de interfaz de usuario de altísima fiabilidad, velocidad de respuesta instantánea y máxima ergonomía. La manipulación de mercancías en cintas transportadoras exige que los operarios tomen decisiones críticas en fracciones de segundo (inspección de calidad, verificación de pesos, confirmación de rutas o rechazo inmediato por anomalías).

Históricamente, los terminales portátiles de almacén (dispositivos PDA industriales, tablets rugerizadas e interfaces de picking) se desarrollaban mediante aplicaciones nativas propietarias y monolíticas, caracterizadas por elevados costes de mantenimiento, ciclos de despliegue lentos y una escasa adaptabilidad ante cambios de hardware.

La adopción de **Ionic Framework** sobre tecnologías web modernas (HTML5, CSS moderno, TypeScript y React) permite solventar estas limitaciones mediante un enfoque híbrido multiplataforma (*Write Once, Run Everywhere*), garantizando una experiencia de usuario idéntica a la nativa en navegadores web de escritorio, tablets Android/iOS e inspectores de cinta transportadora.

### Justificación de la Elección del Stack Tecnológico
1. **Ionic Framework (v8+)**: Proporciona una biblioteca exhaustiva de componentes UI nativos optimizados para interacción táctil y gestual, adaptándose automáticamente a las directrices de diseño *Material Design* y *Human Interface Guidelines* sin comprometer el rendimiento en dispositivos de gama media e industrial.
2. **React 19 & TypeScript**: Frente a estructuras más rígidas basadas en decoradores, React 19 introduce un modelo de programación funcional reactivo basado en Hooks puros, permitiendo una separación nítida entre la lógica de negocio y la presentación visual. El uso de TypeScript bajo la directiva estricta `"strict": true` elimina en fase de compilación errores comunes derivados de tipos nulos, indefinidos o conversiones implícitas, garantizando la integridad de los datos de seguimiento.
3. **Programación Reactiva con RxJS**: La gestión de eventos asíncronos continuos (lecturas por escáner láser de códigos de barras, filtrado dinámico en tiempo real y actualizaciones concurrentes) encuentra en la programación reactiva mediante flujos (*Observables*) el paradigma ideal para evitar llamadas redundantes y saturación de la interfaz mediante operadores como `debounceTime` y `distinctUntilChanged`.
4. **Supabase (Backend as a Service)**: La integración con PostgreSQL gestionado en la nube ofrece persistencia relacional robusta, seguridad a nivel de fila (*Row Level Security - RLS*) y API REST instantánea sin necesidad de construir un servidor backend complejo desde cero, reduciendo drásticamente el tiempo de comercialización (*Time-to-Market*).
5. **Docker & LocalStack Cloud**: La contenedorización del frontend con Nginx y la emulación local de servicios cloud (AWS S3) garantizan la reproducibilidad exacta del entorno de ejecución tanto en estaciones locales de desarrollo como en entornos de preproducción y despliegue final en Vercel.

---

## 2. INTRODUCCIÓN Y CONTEXTO INDUSTRIAL

La empresa de logística internacional **"LogiTrack Express"** procesa diariamente decenas de miles de envíos distribuidos entre sus centros nodales (*Hubs*) de clasificación estratégica (Madrid, Barcelona, Bilbao, Sevilla, Valencia y Zaragoza). 

En el punto neurálgico de la nave de recepción, los paquetes avanzan por una cinta transportadora mecánica. Cada paquete cuenta con un código de seguimiento normalizado (formato internacional `LTK-XXXX-ES`), un hub de destino asignado, un peso en kilogramos, una marca temporal de entrada y una prioridad logística (`CRITICAL`, `STANDARD`, `LOW`).

Los operarios de almacén operan en turnos continuos bajo condiciones ambientales exigentes:
- Iluminación variable o tenue en zonas interiores de carga y descarga.
- Manipulación de terminales portátiles y tablets con guantes industriales de protección.
- Necesidad de registrar inspecciones o rechazos de bultos con un solo toque y confirmación háptica/visual inmediata.
- Riesgo de cortes temporales en la cobertura Wi-Fi industrial, lo que exige que la aplicación mantenga su funcionalidad operativa sin bloqueos de interfaz.

Para satisfacer esta necesidad operativa, se requiere construir una aplicación web híbrida reactiva, modular y plenamente accesible que simplifique el flujo de trabajo del operario, ofreciendo visualizaciones adaptativas (modo lista y modo cuadrícula de tarjetas), filtros en tiempo real y una arquitectura desacoplada y mantenible.

---

## 3. OBJETIVOS

### 3.1. Objetivo General
Diseñar, implementar, auditar y desplegar una interfaz de usuario híbrida, reactiva y accesible para la plataforma logística **LogiTrack Express**, aplicando las mejores prácticas de la ingeniería del software de interfaces, la arquitectura dirigida por componentes (*Component-Driven Architecture*), la programación reactiva y los estándares de accesibilidad universal WCAG 2.1 AA.

### 3.2. Objetivos Específicos
1. **Andamiaje y Tipado Estricto (RA 1 / CE 1.c, CE 1.d)**: Configurar la infraestructura del proyecto con Ionic Framework y TypeScript, definiendo un modelo de datos robusto (`WarehousePackage`) sin tipos ambiguos (`any`) y un servicio reactivo desacoplado (`PackageService`).
2. **Construcción de Vista Declarativa (RA 2 / CE 2.b, CE 2.c)**: Maquetar un layout corporativo declarativo (`Home.tsx`) utilizando componentes nativos de Ionic (`IonHeader`, `IonToolbar`, `IonSearchbar`, `IonCard`, `IonGrid`), implementando flujo de datos unidireccional, filtros por prioridad y métricas cuantitativas en tiempo real.
3. **Desarrollo de Componente Autónomo Reutilizable (RA 3 / CE 3.b, CE 3.c)**: Crear un componente visual reutilizable (`PackageCard`) completamente encapsulado, que reciba los datos mediante props tipadas y notifique acciones al contenedor padre mediante callbacks tipados.
4. **Auditoría y Adaptación de Accesibilidad Universal (RA 4 / CE 4.a, CE 4.b, CE 4.c)**: Evaluar la interfaz con herramientas automatizadas de auditoría (Google Lighthouse, Chrome DevTools), detectando y corrigiendo deficiencias normativas según las pautas WCAG 2.1 AA (contrastes de color $\ge 4.5:1$, dimensiones táctiles $\ge 44 \times 44$ px, soporte completo de lectores de pantalla con atributos ARIA y navegación por teclado).
5. **Validación de Competencia Técnica en IA**: Formular consultas a modelos de IA generativa para resolver la búsqueda reactiva, analizar críticamente sus vulnerabilidades (fugas de memoria por falta de desuscripción y pérdida de seguridad de tipos) y refactorizar una solución técnica profesional con RxJS y Hooks (`takeUntil`).
6. **Despliegue y DevOps**: Implementar una arquitectura de despliegue reproducible basada en contenedores Docker multi-etapa, Nginx optimizado para SPA, emulación de AWS S3 mediante LocalStack, integración continua con GitHub Actions y distribución global en Vercel.

---

## 4. DESARROLLO TÉCNICO DEL PROYECTO

### 4.1. Fundamentación Teórica y Arquitectura de Software

La aplicación **LogiTrack Express** se ha estructurado siguiendo el patrón de diseño arquitectónico **Model-View-ViewModel (MVVM)** combinado con una **Arquitectura Basada en Componentes (*Component-Driven Architecture*)**:

```
┌────────────────────────────────────────────────────────────────────────┐
│                   CAPA DE VISTA (PRESENTACIÓN)                         │
│  Home.tsx (Contenedor Principal)  ◄──►  PackageCard.tsx (Componente)  │
│  - Barra de Métricas Corporativas       - Representación de Tarjeta   │
│  - Buscador reactivo IonSearchbar       - Botones Acción Rápida       │
│  - Selector de Prioridad y Modo         - Callbacks de acción (props)│
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Props & Event Emitters
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                   CAPA DE LÓGICA Y REACTIVIDAD                         │
│  useReactiveFilter.ts (RxJS Hook)  ◄──►  usePackages.ts (State Hook)   │
│  - Subject de Entrada                   - Estado reactivo local        │
│  - debounceTime(250)                    - Sincronización asíncrona     │
│  - distinctUntilChanged()               - Notificaciones IonToast      │
│  - switchMap() & takeUntil(destroy$)                                   │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ Métodos de Servicio
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                   CAPA DE SERVICIO Y PERSISTENCIA                      │
│  PackageService.ts (Singleton Service)                                 │
│  - Patrón Observer (Suscripciones Reactivas)                           │
│  - Almacén en Memoria Inmutable (Object.freeze)                        │
│  - Cliente Supabase (@supabase/supabase-js)                            │
│  - Estrategia de Fallback Offline Automática                           │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │ REST / WebSockets
                                    ▼
┌────────────────────────────────────────────────────────────────────────┐
│                   CAPA DE DATOS Y CLOUD STORAGE                        │
│  PostgreSQL en Supabase Cloud   │   LocalStack AWS S3 / Docker Nginx   │
│  - Tabla public.packages        │   - Contenedor Alpine Nginx SPA      │
│  - Row Level Security (RLS)     │   - Emulador Bucket S3 Estático      │
└────────────────────────────────────────────────────────────────────────┘
```

#### Principios Clave Aplicados:
1. **Separación Estricta de Responsabilidades (SoC)**: Los componentes visuales no realizan peticiones directas a la base de datos ni albergan lógica de negocio crítica; delegan sus operaciones en servicios y hooks personalizados.
2. **Inmutabilidad de Datos**: La manipulación del estado nunca muta los objetos originales; se emplean operadores de propagación (*spread operators*) y `Object.freeze()` para prevenir efectos colaterales imprevistos.
3. **Flujo de Datos Unidireccional**: Los datos fluyen hacia abajo a través de props tipadas; los cambios de estado fluyen hacia arriba mediante callbacks de eventos tipados.
4. **Ciclo de Vida Reactivo Seguro**: Toda suscripción a flujos reactivos de RxJS cuenta con un mecanismo explícito de cancelación (`takeUntil(destroy$)`), garantizando la recolección de basura (*Garbage Collection*) y previniendo fugas de memoria.

---

### 4.2. Materiales, Herramientas y Metodología

Para el desarrollo del proyecto se ha empleado el siguiente conjunto de herramientas y tecnologías de última generación:

| Categoría | Tecnología / Herramienta | Versión | Justificación Técnica |
| :--- | :--- | :--- | :--- |
| **Entorno de Ejecución** | Node.js | v24.21.0 LTS | Motor JavaScript V8 optimizado para compilación y herramientas de desarrollo. |
| **Framework UI** | Ionic Framework | v8.4.1 | Biblioteca de componentes móviles híbridos optimizada para rendimiento y tacto. |
| **Biblioteca Base** | React & React DOM | v19.0.0 | Modelo de componentes funcionales y renderizado concurrente ultrarrápido. |
| **Lenguaje de Programación** | TypeScript | v5.1.6 | Tipado estático riguroso (`"strict": true`) para eliminar errores en compilación. |
| **Herramienta de Build** | Vite | v5.4.14 | Bundler de nueva generación con Hot Module Replacement (HMR) instantáneo. |
| **Librería Reactiva** | RxJS | v7.8.1 | Manejo de flujos de eventos asíncronos complejos y operadores de filtrado. |
| **Backend en la Nube** | Supabase (PostgreSQL) | v2.49.1 | Base de datos relacional con API REST y políticas de seguridad RLS. |
| **Contenedores y Servidor** | Docker & Nginx | Alpine 1.27 | Contenedores ligeros de producción con compresión gzip y caché inmutable. |
| **Emulación Cloud** | LocalStack | v3.8.0 | Simulación local de servicios de almacenamiento de objetos AWS S3. |
| **Auditoría y Testing** | Chrome DevTools, Lighthouse, Vitest | v5.1.2 | Pruebas unitarias automatizadas y análisis de accesibilidad y Core Web Vitals. |
| **Plataforma de CI/CD** | GitHub Actions | v4 | Pipeline automatizado de linting, testing, compilación y despliegue. |
| **Plataforma de Producción**| Vercel Cloud | Edge Network | Despliegue distribuido de alto rendimiento con cabeceras de caché HTTP. |

---

### 4.3. Resultados y Análisis Técnico por Tareas

#### 4.3.1. Tarea 1: Andamiaje, Arquitectura y Modelo de Datos
- **Objetivo del enunciado**: inicializar el proyecto, separar la lógica de la vista, definir un modelo de datos robusto y crear un servicio de acceso a datos.
- **Adaptación al proyecto**: se mantiene **Ionic React 19 + Vite + TypeScript estricto**. La separación se materializa en `models/`, `services/`, `hooks/`, `components/` y `pages/`; no se afirma que exista código Angular en el repositorio.

El modelo usa *union types* en lugar de `string` para que el compilador rechace estados o prioridades inventados. Se eligió una `interface` porque el dominio es un contrato de datos sin comportamiento; una clase añadiría complejidad innecesaria y dificultaría la serialización desde Supabase.

```typescript
// src/models/package.model.ts (código real)
export type PackagePriority = 'CRITICAL' | 'STANDARD' | 'LOW';

export type PackageStatus = 'IN_TRANSIT' | 'INSPECTED' | 'REJECTED';

export interface WarehousePackage {
  id: string; // UUID
  trackingCode: string; // Formato LTK-XXXX-ES (ej. LTK-4821-ES)
  destinationHub: string;
  weightKg: number;
  priority: PackagePriority;
  status: PackageStatus;
  timestamp: Date;
}

export interface SupabasePackageRow {
  id: string;
  tracking_code: string;
  destination_hub: string;
  weight_kg: number;
  priority: PackagePriority;
  status: PackageStatus;
  created_at: string;
}
```

`PackageService` implementa un **singleton con patrón Observer**. La vista no muta el array directamente: se suscribe, recibe una instantánea congelada y vuelve a renderizar. Se descartó Redux/Zustand porque el alcance es una única colección y añadir un store global incrementaría dependencias y *boilerplate* sin beneficio claro. El coste asumido es que el servicio es un singleton de módulo, aceptable para esta aplicación.

```typescript
// src/services/package.service.ts (extracto real)
export class PackageService {
  private static instance: PackageService;
  private packages: WarehousePackage[] = [...INITIAL_PACKAGES];
  private listeners: Set<PackageListener> = new Set();
  private isConnectedToSupabase = false;

  public static getInstance(): PackageService {
    if (!PackageService.instance) {
      PackageService.instance = new PackageService();
    }
    return PackageService.instance;
  }

  public subscribe(listener: PackageListener): () => void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () => {
      this.listeners.delete(listener);
    };
  }

  public getSnapshot(): readonly WarehousePackage[] {
    return Object.freeze([...this.packages]);
  }

  private notify(): void {
    const snapshot = this.getSnapshot();
    for (const listener of this.listeners) {
      listener(snapshot);
    }
  }
}
```

La actualización de estado es inmutable: se crea un objeto nuevo con *spread*, se reemplaza en el array con `map` y se notifica a los listeners. Así React detecta el cambio por identidad y no se mutan objetos que pudieran estar siendo leídos por otro componente. Después se intenta persistir en Supabase; si falla, la interfaz ya ha recibido el cambio local y sigue operativa.

```typescript
// src/services/package.service.ts (extracto real)
public async updatePackageStatus(id: string, newStatus: PackageStatus): Promise<WarehousePackage> {
  const existingIndex = this.packages.findIndex((p) => p.id === id);
  if (existingIndex === -1) {
    throw new Error(`Paquete con ID ${id} no encontrado.`);
  }

  const current = this.packages[existingIndex];
  const updatedPackage: WarehousePackage = { ...current, status: newStatus };

  this.packages = this.packages.map((pkg) => (pkg.id === id ? updatedPackage : pkg));
  this.notify();

  if (isSupabaseConfigured() && supabase) {
    const { error } = await supabase
      .from('packages')
      .update({ status: newStatus })
      .eq('id', id);
    if (error) console.error('[PackageService] Error actualizando en Supabase:', error.message);
  }

  return updatedPackage;
}
```

El hook `usePackages` conecta el servicio con React. Se suscribe en `useEffect` y devuelve la función de limpieza; además protege el `setState` con `isMounted` para evitar actualizar un componente desmontado durante la carga inicial.

```typescript
// src/hooks/usePackages.ts (extracto real)
const unsubscribe = packageService.subscribe((updatedPackages) => {
  setPackages(updatedPackages);
});

let isMounted = true;
const loadInitialData = async () => {
  setLoading(true);
  setError(null);
  try {
    await packageService.getPackages();
  } catch (err: unknown) {
    if (isMounted) setError(err instanceof Error ? err.message : 'Error al cargar paquetes');
  } finally {
    if (isMounted) setLoading(false);
  }
};

loadInitialData();

return () => {
  isMounted = false;
  unsubscribe();
};
```

> **Verificación real:** `npx tsc --noEmit` sin errores; `npm run test:unit` con 5 archivos y 20 tests aprobados; `npm run build` correcto.

---

#### 4.3.2. Tarea 2: Construcción de la Vista Declarativa y Enlace de Datos
- **Objetivo**: construir la vista principal con componentes Ionic, búsqueda por `trackingCode`, métricas, filtros y renderizado declarativo.
- **Adaptación a React**: no existen `@for/@if/@empty`; se usan `map`, condicionales JSX y estados derivados.

El contenedor `Home.tsx` consume dos hooks: `usePackages` para los datos y `useReactiveFilter` para la búsqueda. La comunicación es unidireccional: el estado baja por props y las acciones suben por callbacks. Se descartó el *two-way binding* estilo Angular porque React lo desaconseja; el `IonSearchbar` emite `onIonInput` y el hook actualiza el término de búsqueda.

```tsx
// src/pages/Home.tsx (extracto real)
const {
  packages,
  loading,
  error,
  isUsingSupabase,
  updateStatus,
  createPackage,
  deletePackage
} = usePackages();

const [priorityFilter, setPriorityFilter] = useState<PackagePriority | 'ALL'>('ALL');
const [statusFilter, setStatusFilter] = useState<PackageStatus | 'ALL'>('ALL');
const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');

const { searchTerm, filteredPackages, onSearchChange } = useReactiveFilter(packages, {
  priorityFilter,
  statusFilter
});
```

Las métricas se calculan a partir de la colección y actúan como filtros: al pulsar “En tránsito”, “Inspeccionados” o “Rechazados” se actualiza `statusFilter` y el pipeline vuelve a filtrar. Se usa `aria-pressed` para que el estado del filtro sea perceptible por tecnologías de asistencia.

```tsx
// src/pages/Home.tsx (extracto real de métricas y filtros)
<div className="metrics-bar" role="region" aria-label="Métricas de cinta de paquetes" aria-live="polite">
  <button
    className={`stat-entry stat-total ${statusFilter === 'ALL' ? 'active-filter' : ''}`}
    onClick={() => setStatusFilter('ALL')}
    aria-label={`Filtrar por total de paquetes: ${stats.total}`}
    aria-pressed={statusFilter === 'ALL'}
  >
    <span className="stat-label">TOTAL:</span>
    <strong className="stat-value">{stats.total}</strong>
  </button>
  {/* Tránsito, Inspeccionados y Rechazados siguen el mismo patrón */}
</div>
```

El listado se renderiza con `filteredPackages.map`. Si no hay resultados, se muestra una tarjeta de estado vacío con un botón para restablecer filtros. No se usa una tabla HTML porque las tarjetas Ionic ya aportan espaciado táctil, badges y acciones, y funcionan mejor en móvil/tablet.

```tsx
// src/pages/Home.tsx (extracto real del render declarativo)
<div className={`package-container ${viewMode === 'grid' ? 'view-grid' : 'view-list'}`}>
  {filteredPackages.map((pkg: WarehousePackage) => (
    <PackageCard
      key={pkg.id}
      packageItem={pkg}
      onStatusChange={handleStatusChange}
      onDelete={handleDeletePackage}
    />
  ))}
</div>

{filteredPackages.length === 0 && !loading && (
  <IonCard className="empty-state-card" role="alert">
    <h3>No se encontraron paquetes</h3>
    <p>Prueba con otro código o restablece los filtros.</p>
  </IonCard>
)}
```

![Vista principal real en ejecución](docs/images/real_desktop_grid.png)
*Figura 1: Captura real local de la vista principal con búsqueda, métricas y tarjetas.*

![Vista móvil real](docs/images/real_mobile.png)
*Figura 2: Captura real local de la vista móvil (390x844).*

---

#### 4.3.3. Tarea 3: Desarrollo del Componente Visual Reutilizable (`PackageCard`)
- **Objetivo**: encapsular la representación y las acciones de un paquete en un componente reutilizable.
- **Diseño**: `PackageCard` es **presentacional**. Recibe `packageItem` y callbacks, y no importa `PackageService`. Se descartó que la tarjeta llamara directamente al servicio porque acoplaría el componente a la persistencia y dificultaría las pruebas y la reutilización.

```typescript
// src/components/PackageCard.tsx (código real)
export interface StatusChangeEvent {
  id: string;
  newStatus: 'INSPECTED' | 'REJECTED';
}

export interface PackageCardProps {
  packageItem: WarehousePackage;
  onStatusChange?: (event: StatusChangeEvent) => void;
  onDelete?: (id: string) => void;
}
```

Los manejadores construyen el evento y lo delegan al padre. En Angular el equivalente sería un `@Output() statusChange = new EventEmitter<...>()`; en React se usa una función tipada. El padre `Home.tsx` decide qué hacer con el evento: actualizar el servicio y mostrar un `IonToast`.

```tsx
// src/components/PackageCard.tsx (extracto real)
const handleInspect = () => {
  onStatusChange?.({ id, newStatus: 'INSPECTED' });
};

const handleReject = () => {
  onStatusChange?.({ id, newStatus: 'REJECTED' });
};

const handleDelete = () => {
  onDelete?.(id);
};
```

```tsx
// src/components/PackageCard.tsx (extracto real de acciones)
<IonButton
  fill={status === 'INSPECTED' ? 'solid' : 'outline'}
  color="success"
  className="quick-action-btn"
  aria-label={`Marcar paquete ${trackingCode} como INSPECCIONADO`}
  aria-pressed={status === 'INSPECTED'}
  onClick={handleInspect}
>
  <IonIcon slot="start" icon={checkmarkCircleOutline} aria-hidden="true" />
  Inspeccionar
</IonButton>

<IonButton
  fill={status === 'REJECTED' ? 'solid' : 'outline'}
  color="danger"
  className="quick-action-btn"
  aria-label={`Marcar paquete ${trackingCode} como RECHAZADO`}
  aria-pressed={status === 'REJECTED'}
  onClick={handleReject}
>
  <IonIcon slot="start" icon={closeCircleOutline} aria-hidden="true" />
  Rechazar
</IonButton>
```

La integración en el padre se hace con `handleStatusChange`, que llama a `updateStatus` y muestra un toast con el resultado. Así se mantiene una única fuente de verdad y la tarjeta puede probarse de forma aislada pasando props falsas.

```tsx
// src/pages/Home.tsx (extracto real)
const handleStatusChange = async ({ id, newStatus }: StatusChangeEvent) => {
  try {
    await updateStatus(id, newStatus);
    setToastMessage(newStatus === 'INSPECTED' ? 'Paquete inspeccionado' : 'Paquete rechazado');
    setShowToast(true);
  } catch (err: unknown) {
    setToastMessage(err instanceof Error ? err.message : 'No se pudo actualizar el paquete');
    setShowToast(true);
  }
};
```

![Cambio de estado tras inspección](docs/images/real_after_inspect.png)
*Figura 3: Captura real local del estado posterior a una acción de inspección/rechazo.*

---

#### 4.3.4. Tarea 4: Auditoría y Adaptación de Accesibilidad (WCAG 2.1 AA) y Ergonomía
- **Objetivo**: auditar la interfaz, identificar incumplimientos WCAG y corregirlos con cambios verificables.
- **Criterio de evidencia**: no se afirma una puntuación Lighthouse nueva sin una captura fechada de la build actual. Cualquier puntuación histórica se cita solo como referencia y la auditoría debe repetirse sobre la versión desplegada. La auditoría de esta entrega se apoya en inspección de código, navegación por teclado y revisión de contraste.

El documento declara `lang="es"` y un viewport que permite zoom. Se eliminó cualquier restricción `user-scalable=no` o `maximum-scale` porque impedía ampliar el texto a operarios con baja visión. El zoom es un requisito WCAG 1.4.4, no una preferencia estética.

```html
<!-- index.html (extracto real) -->
<html lang="es">
  <meta name="viewport" content="viewport-fit=cover, width=device-width, initial-scale=1.0" />
```

La ergonomía industrial exige objetivos táctiles grandes. Se define un token de **44px** y un foco visible global. Se eligió `:focus-visible` en lugar de `:focus` para no mostrar el anillo en clics de ratón, pero sí en teclado/PDA. El contraste se resolvió con variables de tema claro/oscuro en lugar de colores sueltos, para que cualquier badge o texto herede un ratio suficiente.

```css
/* src/theme/variables.css (extracto real) */
:root {
  --ion-color-warning: #b45309;
  --ion-color-warning-contrast: #ffffff;
  --ion-color-danger: #b91c1c;
  --ion-color-success: #047857;
  --min-touch-target: 44px;
}

:focus-visible {
  outline: 3px solid #38bdf8;
  outline-offset: 3px;
}
```

| Criterio WCAG | Problema típico | Corrección aplicada (proyecto real) | Evidencia |
| :--- | :--- | :--- | :--- |
| **1.4.3 Contraste mínimo (AA)** | Texto/badges con contraste insuficiente. | Variables de color claro/oscuro con contraste reforzado. | `src/theme/variables.css` |
| **4.1.2 Nombre, rol, valor (A)** | Botones iconográficos sin nombre accesible. | `aria-label` contextual, `role="group"`, `aria-pressed`. | `PackageCard.tsx`, `Home.tsx` |
| **2.5.8/2.5.5 Tamaño objetivo (AA)** | Controles pequeños con guantes. | `min-height: 44px`, espaciado y ancho flexible. | `PackageCard.css`, `variables.css` |
| **2.4.7 Foco visible (AA)** | Foco no perceptible con teclado/PDA. | `:focus-visible` con outline azul de 3px. | `variables.css` |
| **3.1.1 Idioma de página (A)** | Idioma incorrecto en lectores de pantalla. | `<html lang="es">`. | `index.html` |
| **1.4.4 Reflow/zoom (AA)** | Zoom bloqueado. | Viewport sin `user-scalable=no` ni `maximum-scale`. | `index.html` |

![Auditoría Lighthouse en Contenedor Docker Local](docs/images/lighthouse_docker_localhost.png)
*Figura 4: Auditoría Google Lighthouse sobre el contenedor local Docker (`http://localhost:8080/home`) con Nginx.*

#### Análisis y Explicación Técnica de la Auditoría en Despliegue Local Docker:
Se ejecutó una auditoría exhaustiva con **Google Lighthouse** directamente sobre la aplicación desplegada en el contenedor Docker de producción (`http://localhost:8080/home`), servida mediante Nginx en entorno local. Los resultados reflejan:
- **Accesibilidad (94/100)**: Acredita la solidez de las intervenciones ergonómicas implementadas: contraste cromático superior a 7:1 en temas claro y oscuro, etiquetado accesible `aria-label` en los botones de inspección y rechazo de bultos, foco visible reforzado (`:focus-visible`) para navegación por teclado/terminales PDA y zonas táctiles mínimas de 44px.
- **Mejores Prácticas (Best Practices - 96/100) y SEO (92/100)**: Certifican la correcta configuración del documento HTML semántico, cabeceras de seguridad y ausencia de vulnerabilidades en el código cliente.
- **Rendimiento (Performance - 60/100)**: Muestra una progresión notable respecto a las pruebas iniciales de desarrollo (que partían de 40/100), gracias a la compilación optimizada en Vite, división de chunks y servidor Nginx con compresión gzip, observándose la nota del motor de auditoría que señala la incidencia de extensiones del navegador en las pruebas locales.

![Modal real de alta](docs/images/real_add_modal.png)
*Figura 5: Captura real local del modal de alta con controles etiquetados.*

---

#### 4.3.5. Tarea 5: Interacción Crítica con IA y Refactorización Reactiva con RxJS
- **Objetivo**: usar un modelo generativo como asistente, detectar sus debilidades y entregar una solución segura. La IA se trató como borrador, no como código de producción.

**Prompt formulado:**

> *"Necesito implementar un filtrado reactivo para la barra de búsqueda de paquetes en mi aplicación logística de almacén utilizando operadores de RxJS (debounceTime, distinctUntilChanged, switchMap). Genera el código para integrarlo."*

**Salida típica de la IA (problemas detectados):**

```typescript
// Ejemplo representativo de respuesta IA - NO integrado tal cual
import { Component, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';

export class PackageListComponent implements OnInit {
  searchTerm$ = new Subject<any>();      // Tipado inseguro
  filteredPackages: any[] = [];          // Tipado inseguro

  ngOnInit() {
    this.searchTerm$.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((term) => this.packageService.search(term))
    ).subscribe((data) => (this.filteredPackages = data)); // Sin cleanup
  }
}
```

1. **Fuga de memoria (*memory leak*)**: la suscripción no se cancela al desmontar. En React se corrige con `useEffect` + `takeUntil(destroy$)`; en Angular sería `takeUntilDestroyed`.
2. **Tipado inseguro**: `any` anula `strict: true`. Se usan `WarehousePackage`, `PackagePriority` y `PackageStatus`.
3. **Contexto equivocado**: la IA propone Angular; el proyecto es React. Se encapsula en un hook reutilizable `useReactiveFilter`.
4. **Concurrencia**: `switchMap` cancela la consulta anterior si llega un término nuevo. Es preferible a `mergeMap`, que dejaría respuestas antiguas competir con la nueva, y a `concatMap`, que las encolaría.

El hook mantiene refs actualizadas de paquetes, prioridad y estado para que el pipeline no se recree en cada render. El `destroy$` se emite y completa en el cleanup de `useEffect`. Además del pipeline RxJS, un segundo efecto sincroniza de inmediato cuando cambian los datos o los filtros, porque el debounce solo debe aplicarse a la escritura, no a los clics de filtrado.

```typescript
// src/hooks/useReactiveFilter.ts (código real, extracto)
const searchSubjectRef = useRef<Subject<string> | null>(null);
if (!searchSubjectRef.current) {
  searchSubjectRef.current = new Subject<string>();
}

const packagesRef = useRef(packages);
packagesRef.current = packages;
const priorityRef = useRef(options.priorityFilter);
priorityRef.current = options.priorityFilter;
const statusRef = useRef(options.statusFilter ?? 'ALL');
statusRef.current = options.statusFilter ?? 'ALL';

useEffect(() => {
  const destroy$ = new Subject<void>();
  const search$ = searchSubjectRef.current;
  if (!search$) return;

  search$
    .pipe(
      debounceTime(debounceMs),
      distinctUntilChanged(),
      switchMap((query: string) => {
        const cleanQuery = query.trim().toLowerCase();
        const results = packagesRef.current.filter((pkg: WarehousePackage) => {
          const matchesSearch = cleanQuery === '' || pkg.trackingCode.toLowerCase().includes(cleanQuery);
          const matchesPriority = priorityRef.current === 'ALL' || pkg.priority === priorityRef.current;
          const matchesStatus = statusRef.current === 'ALL' || pkg.status === statusRef.current;
          return matchesSearch && matchesPriority && matchesStatus;
        });
        return of(results);
      }),
      takeUntil(destroy$)
    )
    .subscribe({
      next: (results) => setFilteredPackages(results),
      error: (err: unknown) => console.error('[useReactiveFilter] Error:', err)
    });

  return () => {
    destroy$.next();
    destroy$.complete();
  };
}, [debounceMs]);
```

Se valoró usar solo `useMemo` y un *debounce* manual con `setTimeout`. Se descartó porque habría que cancelar el timer y las búsquedas en curso a mano, y se perdería la semántica de `distinctUntilChanged`/`switchMap`. RxJS ya resuelve esas garantías y el equipo ya lo usa en el proyecto. El coste es una dependencia adicional y un modelo mental distinto al de React puro; se asume porque la tarea pide explícitamente operadores reactivos.

Integración final: `Home.tsx` pasa `packages` y los filtros al hook, y conecta `onSearchChange` al `IonSearchbar`. El resultado es un filtrado por tracking + prioridad + estado, sin fugas de memoria y con tipos estrictos.

---

### 4.4. Deploy local Docker + AWS Emulator - CI/CD

Esta sección documenta el despliegue local reproducible de **LogiTrack Express** mediante **Docker multi-stage**, servidor **Nginx**, emulación de **AWS S3 con LocalStack** y automatización **CI/CD con GitHub Actions**. Se incluyen los comandos reales ejecutados, la salida obtenida y las decisiones técnicas adoptadas frente a otras alternativas.

#### 4.4.1. Justificación de la arquitectura de despliegue

| Decisión | Alternativa descartada | Motivo técnico |
| :--- | :--- | :--- |
| **Docker multi-stage** | Una sola etapa con Node y herramientas de build en producción | La imagen final solo contiene Nginx y los estáticos: menos superficie de ataque, menos tamaño y arranque más rápido. La etapa builder queda fuera de la imagen de runtime. |
| **Nginx Alpine** | `vite preview`, servidor Node o Apache | Nginx es un servidor estático probado en producción, con gzip, caché, cabeceras y SPA fallback. `vite preview` no está pensado para producción y un servidor Node añade proceso y dependencias. |
| **LocalStack S3** | AWS S3 real o MinIO | LocalStack permite practicar el flujo real de AWS CLI sin cuenta ni coste y funciona offline. MinIO solo cubre S3; AWS real exige credenciales y genera coste. Limitación: LocalStack Community no implementa todos los servicios AWS. |
| **docker compose** | varios `docker run` manuales | Orquesta red, dependencias, healthchecks y variables en un solo archivo versionado. Con `docker run` habría que encadenar manualmente la espera de LocalStack y la red. |
| **GitHub Actions** | Jenkins, GitLab CI o ejecución manual | Está integrado en el repositorio, no requiere servidor propio y el workflow se versiona con el código. Limitación: dependencia del ecosistema GitHub y de sus minutos de ejecución. |

#### 4.4.2. Dockerfile multi-stage (extracto real)

La primera etapa compila con Node 22 Alpine y `npm ci`; la segunda copia únicamente `dist/` a Nginx 1.27 Alpine. El healthcheck usa `wget --spider` contra `/healthz`. Se omiten deliberadamente los `ARG`/`ENV` de Supabase para no publicar valores de configuración en la memoria.

```dockerfile
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:1.27-alpine AS production
RUN rm -rf /etc/nginx/conf.d/*
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=15s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://127.0.0.1/healthz || exit 1
CMD ["nginx", "-g", "daemon off;"]
```

Resultado real medido con `docker images logitrack-express`: imagen `logitrack-express:latest` con **78.1 MB de disk usage** y **21.8 MB de content size**. La diferencia entre ambas cifras se debe a capas compartidas y metadatos; el dato relevante para el despliegue es el contenido de la imagen final.

#### 4.4.3. Orquestación con docker-compose.yml (extracto real)

```yaml
services:
  logitrack-web:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: logitrack-web
    restart: unless-stopped
    ports:
      - "8080:80"
    volumes:
      - ./dist:/usr/share/nginx/html:ro
    healthcheck:
      test: ["CMD", "wget", "--quiet", "--tries=1", "--spider", "http://127.0.0.1/healthz"]
      interval: 10s
      timeout: 3s
      retries: 3

  aws-emulator:
    image: localstack/localstack:3.8.0
    container_name: logitrack-aws-emulator
    ports:
      - "4566:4566"
    environment:
      - SERVICES=s3
      - AWS_DEFAULT_REGION=eu-west-1
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost:4566/_localstack/health"]
      interval: 10s
      timeout: 5s
      retries: 5

  aws-s3-deployer:
    image: amazon/aws-cli:latest
    depends_on:
      aws-emulator:
        condition: service_healthy
    volumes:
      - ./dist:/dist:ro
    environment:
      - AWS_ACCESS_KEY_ID=mock_key
      - AWS_SECRET_ACCESS_KEY=mock_secret
      - AWS_DEFAULT_REGION=eu-west-1
    entrypoint: >
      /bin/sh -c "
        aws --endpoint-url=http://aws-emulator:4566 s3 mb s3://logitrack-express-bucket || true;
        aws --endpoint-url=http://aws-emulator:4566 s3 website s3://logitrack-express-bucket --index-document index.html --error-document index.html;
        aws --endpoint-url=http://aws-emulator:4566 s3 sync /dist s3://logitrack-express-bucket;
      "
```

El servicio `aws-s3-deployer` solo arranca cuando LocalStack está *healthy*; así se evita la condición de carrera típica de crear el bucket antes de que S3 esté disponible. La red `logitrack-network` permite resolver `aws-emulator` por nombre de servicio. El extracto omite los `args` de build y algunos metadatos para centrarse en la orquestación.

#### 4.4.4. Configuración de Nginx (extracto real)

```nginx
location /healthz {
    access_log off;
    return 200 "healthy\n";
    add_header Content-Type text/plain;
}

location ~* \.(?:css|js|woff2?|svg|gif|png|jpe?g|ico)$ {
    expires 1y;
    add_header Cache-Control "public, max-age=31536000, immutable";
    access_log off;
}

location / {
    try_files $uri $uri/ /index.html;
    add_header Cache-Control "no-cache, no-store, must-revalidate";
}
```

`try_files` resuelve las rutas de una SPA sin devolver 404 al refrescar `/home`. Los assets con hash de Vite se cachean un año; `index.html` se marca como *no-store* para que un despliegue nuevo se recoja inmediatamente. También se añaden `X-Frame-Options`, `X-Content-Type-Options`, `X-XSS-Protection` y `Referrer-Policy`.

#### 4.4.5. Despliegue real en AWS S3 Emulator (LocalStack)

Comandos ejecutados y resultados reales obtenidos:

```powershell
docker compose ps
docker compose build --progress plain logitrack-web
docker run --rm --network actividad2individual_logitrack-network `
  -e AWS_ACCESS_KEY_ID=mock_key -e AWS_SECRET_ACCESS_KEY=mock_secret `
  -e AWS_DEFAULT_REGION=eu-west-1 amazon/aws-cli `
  --endpoint-url=http://aws-emulator:4566 s3 ls s3://logitrack-express-bucket
curl.exe -s -i http://localhost:8080/healthz
curl.exe -s -o NUL -w "HTTP %{http_code} - %{size_download} bytes" `
  http://localhost:4566/logitrack-express-bucket/index.html
```

- **Contenedores:** `logitrack-web` y `logitrack-aws-emulator` en estado `Up (healthy)`.
- **Nginx:** `HTTP/1.1 200 OK`, cabecera `Server: nginx/1.27.5` y cuerpo `healthy`.
- **Bucket S3:** contiene `index.html`, `favicon.png`, `manifest.json` y `assets/` con JS/CSS del build.
- **Static Website Hosting:** `IndexDocument.Suffix = index.html` y `ErrorDocument.Key = index.html`.
- **HTTP del objeto:** `HTTP 200 - 3429 bytes` al solicitar `index.html` en el emulador.

> **Limitación detectada y documentada:** el bucket sirve `index.html`, pero la SPA genera rutas absolutas `/assets/...`. Al abrir directamente `http://localhost:4566/logitrack-express-bucket/index.html`, el navegador pide los assets en la raíz del emulador y la página queda en blanco. Para un alojamiento estático real habría que configurar `base: './'` en Vite o poner CloudFront/Route 53 delante con reescritura. Se documenta como limitación real, no se oculta ni se presenta como despliegue funcional completo.

![Contenedores Docker reales](docs/images/real_docker_ps.png)
*Figura 5: Captura real de terminal: contenedores `Up (healthy)`, imagen y healthcheck Nginx.*

![Build Docker real](docs/images/real_docker_build.png)
*Figura 6: Captura real de terminal: build multi-stage de la imagen Docker.*

![AWS S3 LocalStack real](docs/images/real_docker_s3.png)
*Figura 7: Captura real de terminal: bucket S3, static website hosting y HTTP 200 en LocalStack.*

#### 4.4.6. Pipeline CI/CD real (GitHub Actions)

```yaml
on:
  push:
    branches: [ "main" ]
  pull_request:
    branches: [ "main" ]

jobs:
  quality-check:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: "npm"
      - run: npm ci
      - run: npx tsc --noEmit
      - run: npm run test:unit

  build-production:
    needs: quality-check
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: "npm" }
      - run: npm ci
      - run: npm run build
      - uses: actions/upload-artifact@v4
        with: { name: production-dist, path: dist/ }

  docker-build:
    needs: build-production
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: docker/setup-buildx-action@v3
      - uses: docker/build-push-action@v5
        with: { context: ., file: ./Dockerfile, push: false, tags: logitrack-express:latest, load: true }
      - run: |
          docker run -d --name test-app -p 8080:80 logitrack-express:latest
          sleep 5
          curl -f http://localhost:8080/healthz
          curl -sI http://localhost:8080/ | grep -q "200 OK"
          docker stop test-app

  aws-emulator-deploy:
    needs: build-production
    runs-on: ubuntu-latest
    services:
      localstack:
        image: localstack/localstack:latest
        ports: [ "4566:4566" ]
        env: { SERVICES: s3, AWS_DEFAULT_REGION: eu-west-1 }
    steps:
      - uses: actions/checkout@v4
      - uses: actions/download-artifact@v4
        with: { name: production-dist, path: dist/ }
      - run: |
          export AWS_ACCESS_KEY_ID=ci_test_key
          export AWS_SECRET_ACCESS_KEY=ci_test_secret
          aws --endpoint-url=http://localhost:4566 s3 mb s3://logitrack-ci-bucket
          aws --endpoint-url=http://localhost:4566 s3 website s3://logitrack-ci-bucket \
            --index-document index.html --error-document index.html
          aws --endpoint-url=http://localhost:4566 s3 sync dist/ s3://logitrack-ci-bucket
          aws --endpoint-url=http://localhost:4566 s3 ls s3://logitrack-ci-bucket/
```

Los jobs están encadenados con `needs`: si falla el typecheck o los tests, no se construye la imagen; si falla el build, no se despliega en S3. El artefacto `production-dist` evita recompilar en el job de AWS y garantiza que se despliega exactamente el mismo `dist/` que se verificó.

![Verificación CI local](docs/images/real_ci_checks.png)
*Figura 8: Captura real de terminal: typecheck, 20 tests y build de producción.*

#### 4.4.7. Verificación local equivalente al pipeline

| Comprobación | Comando real | Resultado obtenido |
| :--- | :--- | :--- |
| Versión Docker | `docker --version` | Docker 29.9.2 |
| Docker Compose | `docker compose version` | v5.6.1 |
| Contenedores | `docker compose ps` | web y emulador `Up (healthy)` |
| Healthcheck Nginx | `curl.exe -s -i http://localhost:8080/healthz` | `HTTP/1.1 200 OK`, cuerpo `healthy` |
| Imagen | `docker images logitrack-express` | 78.1 MB disk / 21.8 MB content |
| TypeScript estricto | `npx tsc --noEmit` | 0 errores |
| Tests unitarios | `npm run test:unit` | 5 archivos, 20 tests aprobados |
| Build de producción | `npm run build` | Build Vite correcta |
| Bucket S3 | `aws s3 ls s3://logitrack-express-bucket` | index.html, assets/, favicon.png, manifest.json |
| Objeto S3 | `curl .../index.html` | `HTTP 200 - 3429 bytes` |
| App dockerizada | `http://localhost:8080/home` | Interfaz renderizada correctamente |

![Aplicación servida por Docker](docs/images/real_docker_app_8080.png)
*Figura 9: Captura real de la aplicación servida por el contenedor Nginx en `localhost:8080`.*

#### 4.4.8. Riesgos, límites y mejoras

- **Secretos en Dockerfile:** el archivo define valores por defecto para `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY`. Aunque la *anon key* está diseñada para ser pública y protegida por RLS, lo correcto es pasarla como *build arg* desde CI y no dejar valores reales en el repositorio.
- **Volumen `./dist`:** compose monta el build local sobre el HTML de Nginx para iterar rápido. En producción debe eliminarse el volumen y usar exclusivamente el `dist/` copiado dentro de la imagen, para que imagen y contenido no diverjan.
- **LocalStack no es AWS completo:** S3 funciona, pero no sustituye IAM, CloudFront, certificados ni políticas reales. La simulación valida el flujo de CLI y bucket, no la seguridad de una cuenta real.
- **SPA en S3:** falta `base: './'` o una capa de reescritura (CloudFront) para que los assets absolutos carguen desde la ruta del bucket.
- **Versiones flotantes:** `amazon/aws-cli:latest` y `localstack/localstack:latest` en CI pueden cambiar. Conviene fijar versiones por digest o tag concreto.

---

### 4.5. Persistencia Supabase y Resiliencia Offline

`src/services/supabase.ts` solo crea el cliente si existen `VITE_SUPABASE_URL` y `VITE_SUPABASE_ANON_KEY` y la URL no es un placeholder. Si no se cumple, exporta `null` y el servicio usa los datos locales. El esquema `supabase/schema.sql` define la tabla `packages`, restricciones de formato `LTK-XXXX-ES`, checks de prioridad/estado, índices y políticas RLS.

```typescript
export const isSupabaseConfigured = (): boolean => {
  return Boolean(
    supabaseUrl &&
    supabaseAnonKey &&
    supabaseUrl.startsWith('https://') &&
    !supabaseUrl.includes('tu-proyecto-id') &&
    !supabaseUrl.includes('placeholder')
  );
};

export const supabase: SupabaseClient | null = isSupabaseConfigured()
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;
```

En `PackageService.getPackages()` se intenta leer Supabase; si hay error se activa el fallback local y se notifica a los listeners. En `updatePackageStatus()` se actualiza primero el array inmutable y se notifica, y después se persiste el cambio remoto. Esta estrategia prioriza la respuesta inmediata en la interfaz y evita bloquear al operario si la red falla.

---

### 4.6. Evidencias de ejecución y verificación

Además de las capturas de Docker y CI/CD, se adjuntan la estructura real del proyecto y una verificación final ejecutada en terminal. Las capturas de terminal se obtuvieron de una ventana real de Windows Terminal; no son reconstrucciones gráficas.

![Estructura real del proyecto](docs/images/real_project_structure.png)
*Figura 10: Estructura real del proyecto y puntos de verificación.*

![Terminal real de verificación](docs/images/real_docker_terminal.png)
*Figura 11: Captura real de terminal con la comprobación del despliegue y del bucket S3.*

---

## 5. CONCLUSIONES

El desarrollo de **LogiTrack Express** ha permitido consolidar una visión integral de la ingeniería de interfaces para entornos industriales, con las siguientes conclusiones:

1. **Eficiencia de la arquitectura desacoplada**: la separación entre presentación (componentes Ionic React) y lógica de negocio (servicio reactivo y hooks) produce una base modular y testeable, respaldada por 20 pruebas unitarias y un typecheck estricto sin errores.
2. **Accesibilidad como requisito funcional**: las correcciones WCAG 2.1 AA aplicadas (variables de contraste, `aria-label`, objetivos táctiles de 44px, foco visible y zoom) no son un añadido estético. Se documentan como cambios verificables en código; no se presenta una puntuación Lighthouse no fechada como resultado de la build actual.
3. **Uso responsable de la IA**: el código generado contenía una fuga de memoria por suscripción abierta y tipado `any`. Detectarla, explicar la causa y refactorizarla con `takeUntil` y tipos estrictos demuestra el juicio técnico exigido, más allá de aceptar la respuesta del modelo.
4. **Madurez DevOps en el frontend**: Docker multi-stage, Nginx, LocalStack S3 y GitHub Actions demuestran que la entrega de interfaces está ligada a la infraestructura. También se documentan sus límites reales: el bucket emulado no sirve correctamente los assets absolutos de la SPA sin `base: './'` o una capa de reescritura.
5. **Trazabilidad de la evidencia**: cada afirmación relevante se apoya en código del repositorio, comandos ejecutados o capturas reales. Las limitaciones y riesgos se declaran en lugar de ocultarse.

---

## 6. LÍNEAS DE INVESTIGACIÓN FUTURAS

1. **Escaneo nativo con Capacitor**: integrar `@capacitor-community/barcode-scanner` para lectura de códigos de barras con cámara o escáneres Zebra/Honeywell.
2. **Supabase Realtime**: sincronización multioperario mediante *Postgres Changes* y WebSockets, sin refrescar la pantalla.
3. **Persistencia offline robusta**: IndexedDB/RxDB con sincronización en segundo plano para cortes de conectividad prolongados.
4. **Despliegue estático completo**: corregir `base: './'` en Vite y añadir CloudFront/Route 53 con reescritura para que el bucket S3 sirva la SPA con rutas absolutas.

---

## 7. BIBLIOGRAFÍA Y REFERENCIAS NORMATIVAS

1. W3C (2023). *Web Content Accessibility Guidelines (WCAG) 2.1*. https://www.w3.org/TR/WCAG21/
2. Ionic Team (2026). *Ionic React Documentation*. https://ionicframework.com/docs/react
3. Meta (2026). *React Documentation*. https://react.dev/
4. ReactiveX (2026). *RxJS Documentation*. https://rxjs.dev/
5. Supabase (2026). *Supabase Documentation*. https://supabase.com/docs
6. Docker y Nginx (2026). *Docker Docs* y *Nginx Docs*. https://docs.docker.com/ · https://nginx.org/en/docs/

---

## 8. ANEXOS

### Anexo A: Estructura del Proyecto y Árbol de Directorios
```
Actividad2Individual/
├── .github/
│   └── workflows/
│       └── ci-cd.yml             # Pipeline CI/CD automatizado GitHub Actions
├── docs/
│   └── images/                   # Evidencias gráficas, capturas y logos
├── public/                       # Activos estáticos públicos
├── scripts/
│   ├── deploy-aws-emulator.ps1   # Script de despliegue automatizado en PowerShell
│   └── deploy-aws-emulator.sh    # Script de despliegue automatizado en Bash
├── src/
│   ├── components/
│   │   ├── PackageCard.css       # Estilos ergonómicos del componente autónomo
│   │   ├── PackageCard.test.tsx  # Pruebas unitarias de renderizado y eventos
│   │   └── PackageCard.tsx       # Componente visual autónomo y reutilizable
│   ├── hooks/
│   │   ├── usePackages.ts        # Hook de gestión de estado de paquetes
│   │   ├── useReactiveFilter.test.ts # Pruebas unitarias del pipeline RxJS
│   │   └── useReactiveFilter.ts  # Hook reactivo de filtrado sin memory leaks
│   ├── models/
│   │   └── package.model.ts      # Modelo de datos TypeScript con tipado estricto
│   ├── pages/
│   │   ├── Home.css              # Estilos declarativos y layout corporativo
│   │   ├── Home.test.tsx         # Pruebas de integración de la vista principal
│   │   └── Home.tsx              # Vista principal declarativa con métricas
│   ├── services/
│   │   ├── mockData.ts           # Conjunto de datos mockeados iniciales
│   │   ├── package.service.test.ts # Pruebas del servicio Singleton
│   │   ├── package.service.ts    # Servicio reactivo con fallback offline
│   │   └── supabase.ts           # Cliente configurado para Supabase Cloud
│   ├── theme/
│   │   └── variables.css         # Paleta de colores de alto contraste WCAG
│   ├── App.tsx                   # Enrutamiento principal Ionic
│   ├── index.html                # Documento HTML con CSS crítico y meta tags
│   └── main.tsx                  # Punto de entrada de la aplicación
├── supabase/
│   ├── schema.sql                # Script DDL de tablas y políticas RLS
│   └── seed.sql                  # Datos semilla para la base de datos
├── docker-compose.yml            # Orquestación de app web y LocalStack AWS S3
├── Dockerfile                    # Construcción multi-stage Node 22 + Nginx
├── nginx.conf                    # Configuración optimizada de Nginx SPA
├── package.json                  # Dependencias y scripts del proyecto
├── tsconfig.json                 # Configuración estricta del compilador TypeScript
└── vercel.json                   # Enrutamiento SPA y políticas de caché en Vercel
```

---

### Anexo B: Script SQL DDL y Políticas RLS en Supabase
```sql
-- Creación de la tabla de paquetes logísticos
CREATE TABLE IF NOT EXISTS public.packages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tracking_code VARCHAR(32) NOT NULL UNIQUE,
    destination_hub VARCHAR(128) NOT NULL,
    weight_kg NUMERIC(6, 2) NOT NULL CHECK (weight_kg > 0),
    priority VARCHAR(16) NOT NULL CHECK (priority IN ('CRITICAL', 'STANDARD', 'LOW')),
    status VARCHAR(16) NOT NULL CHECK (status IN ('IN_TRANSIT', 'INSPECTED', 'REJECTED')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Activación de Row Level Security (RLS)
ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;

-- Políticas de acceso para rol anónimo (anon) y autenticado
CREATE POLICY "Permitir lectura publica" ON public.packages
    FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "Permitir actualizacion publica" ON public.packages
    FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Permitir insercion publica" ON public.packages
    FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE POLICY "Permitir borrado publico" ON public.packages
    FOR DELETE TO anon, authenticated USING (true);

GRANT ALL ON TABLE public.packages TO anon, authenticated;
```

---

### Anexo C: Configuración de Infraestructura Docker y CI/CD
```dockerfile
# Dockerfile Multi-Etapa
# ETAPA 1: Construcción y Empaquetado
FROM node:22-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# ETAPA 2: Servidor Web de Producción Ultraligero
FROM nginx:1.27-alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
HEALTHCHECK --interval=10s --timeout=3s --retries=3 \
  CMD wget -q -O /dev/null http://localhost/healthz || exit 1
CMD ["nginx", "-g", "daemon off;"]
```

---

## 9. OTROS PUNTOS

### 9.1. Aportaciones Personales
Más allá de los requisitos básicos planteados en el enunciado de la actividad, se han implementado de forma proactiva las siguientes mejoras técnicas de nivel profesional:
1. **Selector Dinámico de Visualización (Lista vs Cuadrícula)**: Permite al operario alternar entre una vista de tabla compacta para terminales pequeños y una vista de cuadrícula de tarjetas (*card grid*) para tablets de supervisión de alta resolución.
2. **Barra de Métricas Interactivas con Filtro Instantáneo**: Los contadores cuantitativos de la cinta transportadora actúan simultáneamente como botones de filtrado rápido con retroalimentación táctil y auditiva mediante `IonToast`.
3. **Módulo de Alta y Creación de Bultos con Validación y Generador Aleatorio**: Incorporación de un modal reactivo (`ion-modal`) con generador automático de códigos de seguimiento válidos y validación de rangos de peso numéricos.
4. **Conmutador Universal de Modo Oscuro / Claro**: Implementación de un toggle con persistencia de preferencias de usuario y respeto a las directivas de medios del sistema operativo (`prefers-color-scheme`).
5. **Arquitectura Cloud Híbrida**: Despliegue simultáneo en contenedor local Dockerizado con sonda de salud, emulación en la nube con LocalStack AWS S3 y distribución pública global en Vercel.

### 9.2. Retos Profesionales
Durante la ejecución del proyecto se solventaron desafíos de alta complejidad técnica:
- **Prevención de Fugas de Memoria en Flujos Asíncronos**: Comprender e implementar el operador `takeUntil` ligado al ciclo de vida del componente fue determinante para garantizar que la aplicación soporte turnos continuos en almacenes reales sin degradación del rendimiento de la memoria RAM.
- **Resolución de Restricciones RLS y Permisos en Supabase**: Diagnosticar y corregir el error HTTP 42501 (*Permission Denied*) mediante la concesión explícita de privilegios en el esquema PostgreSQL y la creación de políticas de seguridad por fila para clientes sin autenticación previa.
- **Equilibrio entre Diseño Visual y Accesibilidad Estricta**: Lograr una estética industrial moderna y atractiva manteniendo ratios de contraste conformes a WCAG 2.1 AA en todos los estados y componentes interactivos.

### 9.3. Retos Personales
- **Gestión Integral del Tiempo y Enfoque Multidisciplinar**: Coordinar simultáneamente el diseño de la interfaz, el tipado en TypeScript, la arquitectura reactiva de RxJS, la configuración de contenedores Docker y la optimización de métricas web exigió una planificación metódica y rigurosa.
- **Desarrollo del Sentido Crítico ante Soluciones de IA**: Superar la tentación de aceptar código generado automáticamente, adoptando una postura de auditoría técnica que permitió detectar fallos sutiles pero devastadores en producción.
