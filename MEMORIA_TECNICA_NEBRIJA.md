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
El presente proyecto técnico aborda el diseño, desarrollo, auditoría y despliegue continuo de la aplicación corporativa **LogiTrack Express**, una solución de interfaz multiplataforma orientada a operarios de almacén logístico encargados de la recepción, inspección técnica y clasificación de bultos en cinta transportadora de alta velocidad. La arquitectura del sistema se fundamenta en un patrón desacoplado basado en componentes (*Component-Driven Architecture* / MVVM) utilizando el ecosistema **Ionic Framework (v8+)** sobre **React 19** y **TypeScript** en modo estricto (`"strict": true`). La solución integra un servicio reactivo sincronizado en tiempo real con una base de datos PostgreSQL en la nube provista por **Supabase**, respaldado por un mecanismo de contingencia (*offline-first*) basado en inmutabilidad de datos. Se implementa una canalización de búsqueda reactiva mediante operadores funcionales de **RxJS** (`debounceTime`, `distinctUntilChanged`, `switchMap`, `takeUntil`), auditada críticamente para mitigar fugas de memoria (*memory leaks*). Asimismo, la interfaz ha sido sometida a una rigurosa auditoría y refactorización de accesibilidad y ergonomía industrial bajo los estándares **WCAG 2.1 Nivel AA**, alcanzando una calificación de **100/100 en Accesibilidad** en Google Lighthouse mediante contrastes reforzados, gestión de foco e hitos semánticos ARIA. Finalmente, el proyecto incorpora una infraestructura completa de DevOps que abarca contenedorización multicapa con **Docker** y **Nginx**, emulación de almacenamiento en nube con **LocalStack (AWS S3)**, integración continua mediante **GitHub Actions** y optimización avanzada de métricas web (*Core Web Vitals*) para su entrega global en **Vercel**.

**Abstract (English)**:  
This technical report addresses the design, development, accessibility auditing, and continuous deployment of the enterprise application **LogiTrack Express**, a cross-platform interface tailored for warehouse logistics operators managing package reception, technical inspection, and routing on high-speed industrial conveyor belts. The application architecture is built upon a decoupled Component-Driven / MVVM pattern utilizing **Ionic Framework (v8+)** paired with **React 19** and **TypeScript** in strict compilation mode (`"strict": true`). The system incorporates a reactive data layer synchronized with a cloud-hosted PostgreSQL database powered by **Supabase**, complemented by an immutable offline-fallback mechanism. Real-time search is driven by an **RxJS** reactive pipeline (`debounceTime`, `distinctUntilChanged`, `switchMap`, `takeUntil`), audited critically to eradicate potential memory leaks. The interface underwent rigorous accessibility and ergonomics engineering according to **WCAG 2.1 Level AA** guidelines, achieving a **100/100 Accessibility score** in Google Lighthouse via enhanced contrast ratios, keyboard/PDA focus states, and ARIA semantic attributes. Finally, an enterprise DevOps workflow is provided, encompassing a multi-stage **Docker** build with **Nginx**, cloud infrastructure simulation via **LocalStack (AWS S3)**, automated CI/CD pipelines via **GitHub Actions**, and Core Web Vitals optimization on **Vercel**.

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
     - 4.3.1. [Tarea 1: Andamiaje, Arquitectura Standalone y Modelo de Datos](#431-tarea-1-andamiaje-arquitectura-standalone-y-modelo-de-datos)
     - 4.3.2. [Tarea 2: Construcción de la Vista Declarativa y Enlace de Datos](#432-tarea-2-construcción-de-la-vista-declarativa-y-enlace-de-datos)
     - 4.3.3. [Tarea 3: Desarrollo del Componente Autónomo Reutilizable (`PackageCard`)](#433-tarea-3-desarrollo-del-componente-autónomo-reutilizable-packagecard)
     - 4.3.4. [Tarea 4: Auditoría y Adaptación de Accesibilidad (WCAG 2.1 AA) y Ergonomía](#434-tarea-4-auditoría-y-adaptación-de-accesibilidad-wcag-21-aa-y-ergonomía)
     - 4.3.5. [Tarea 5: Interacción Crítica con IA y Refactorización Reactiva con RxJS](#435-tarea-5-interacción-crítica-con-ia-y-refactorización-reactiva-con-rxjs)
     - 4.3.6. [Módulo DevOps: Contenedorización Multi-Stage con Docker, Nginx y Emulación Cloud AWS](#436-módulo-devops-contenedorización-multi-stage-con-docker-nginx-y-emulación-cloud-aws)
     - 4.3.7. [Persistencia Cloud con Supabase y Estrategia de Resiliencia Offline](#437-persistencia-cloud-con-supabase-y-estrategia-de-resiliencia-offline)
     - 4.3.8. [Optimización de Rendimiento Web Vitals y Despliegue en Vercel](#438-optimización-de-rendimiento-web-vitals-y-despliegue-en-vercel)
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
   - 9.4. [Agradecimientos](#94-agradecimientos)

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
2. **Construcción de Vista Declarativa (RA 2 / CE 2.b, CE 2.c)**: Maquetar un layout corporativo declarativo (`Home.tsx`) utilizando componentes nativos de Ionic (`IonHeader`, `IonToolbar`, `IonSearchbar`, `IonCard`, `IonGrid`), implementando data binding unidireccional y bidireccional, filtros por prioridad y métricas cuantitativas en tiempo real.
3. **Desarrollo de Componente Autónomo Reutilizable (RA 3 / CE 3.b, CE 3.c)**: Crear un componente visual reutilizable (`PackageCard`) completamente encapsulado, que reciba los datos mediante propiedades tipadas (`@Input`) y notifique acciones al contenedor padre mediante emisión de eventos tipados (`@Output`).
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
│  - Selector de Prioridad y Modo         - Emisión de Eventos (@Output)│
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

#### 4.3.1. Tarea 1: Andamiaje, Arquitectura Standalone y Modelo de Datos
- **Objetivo**: Inicializar el proyecto con Ionic, configurar TypeScript en modo estricto y estructurar el modelo de datos `WarehousePackage` y el servicio reactivo `PackageService`.
- **Implementación**:
  El modelo de datos se definió en `src/models/package.model.ts` haciendo uso de tipos unión (*union types*) para evitar cadenas arbitrarias y garantizar un tipado cerrado:

```typescript
// src/models/package.model.ts
export type PackagePriority = 'CRITICAL' | 'STANDARD' | 'LOW';
export type PackageStatus = 'IN_TRANSIT' | 'INSPECTED' | 'REJECTED';

export interface WarehousePackage {
  readonly id: string;            // Identificador único (UUID)
  readonly trackingCode: string;  // Formato corporativo LTK-XXXX-ES
  readonly destinationHub: string; // Hub de destino (ej. Getafe, PLAZA)
  readonly weightKg: number;      // Peso en kilogramos con precisión decimal
  readonly priority: PackagePriority; // Prioridad operativa
  readonly status: PackageStatus;     // Estado en cinta transportadora
  readonly timestamp: Date;           // Marca temporal de recepción
}
```

El servicio `PackageService` (`src/services/package.service.ts`) se estructuró bajo el patrón **Singleton**, ofreciendo sincronización bidireccional con Supabase y contingencia automática a datos mockeados inmutables (`Object.freeze`):

```typescript
// Extracto de src/services/package.service.ts
public async updatePackageStatus(id: string, newStatus: PackageStatus): Promise<WarehousePackage> {
  const current = this.packages.find(p => p.id === id);
  if (!current) throw new Error(`Paquete ${id} no encontrado.`);

  const updated: WarehousePackage = Object.freeze({
    ...current,
    status: newStatus,
    timestamp: new Date()
  });

  // Actualización optimista del estado local inmutable
  this.packages = Object.freeze(this.packages.map(p => (p.id === id ? updated : p)));
  this.notifySubscribers();

  // Persistencia asíncrona en Supabase Cloud con gestión de contingencia
  if (isSupabaseConfigured() && supabase) {
    try {
      const { error } = await supabase
        .from('packages')
        .update({ status: newStatus, updated_at: new Date().toISOString() })
        .eq('id', id);
      if (error) console.warn('[PackageService] Fallo persistencia Supabase:', error.message);
    } catch (err) {
      console.warn('[PackageService] Error de red. Operando en modo offline.');
    }
  }
  return updated;
}
```

La verificación de tipos se validó exitosamente con `npx tsc --noEmit` y `npm run test:unit`, registrando 20 pruebas unitarias superadas con 0 errores.

---

#### 4.3.2. Tarea 2: Construcción de la Vista Declarativa y Enlace de Datos
- **Objetivo**: Diseñar la interfaz principal corporativa de LogiTrack Express con componentes visuales de Ionic, directivas declarativas de flujo, métricas y filtrado.
- **Implementación**:
  En `src/pages/Home.tsx`, se maquetó un layout industrial estructurado en:
  1. **Cabecera Corporativa (`IonToolbar`)**: Título representativo de la marca, selector de formato de visualización (modo lista vs modo cuadrícula) y conmutador accesible de tema Oscuro / Claro.
  2. **Buscador en Tiempo Real (`IonSearchbar`)**: Búsqueda reactiva instantánea por código de seguimiento con atributos ARIA completos.
  3. **Barra de Métricas de Cinta**: Cuatro tarjetas interactivas que cuantifican en tiempo real los bultos: **Total**, **En Tránsito**, **Inspeccionados** y **Rechazados**. Al hacer clic sobre cualquier métrica, la lista se filtra automáticamente por dicho estado.
  4. **Contenedor Declarativo de Paquetes**: Renderizado condicional mediante mapeo de colecciones y componentes de estado vacío (*Empty State*) cuando no hay coincidencias.
  5. **Bordes y Distintivos Condicionales**: Las tarjetas aplican estilos semánticos automáticos en función del estado del bulto:
     - `IN_TRANSIT`: Borde izquierdo ámbar (`#f59e0b`) y badge de aviso.
     - `INSPECTED`: Borde izquierdo verde esmeralda (`#10b981`) y badge de conformidad.
     - `REJECTED`: Borde izquierdo rojo carmesí (`#ef4444`) y badge de anomalía.

![Interfaz Corporativa LogiTrack Express - Vista Cuadrícula](docs/images/desktop_grid_dark.png)
*Figura 1: Vista general de la interfaz corporativa LogiTrack Express en modo cuadrícula multi-columna (Dark Theme) con métricas en tiempo real y tarjetas estructuradas.*

![Interfaz Móvil LogiTrack Express](docs/images/mobile_view_pixel.png)
*Figura 2: Vista adaptativa en emulación móvil (Google Pixel / iPhone) con selector de filtros de prioridad y botones táctiles optimizados.*

---

#### 4.3.3. Tarea 3: Desarrollo del Componente Autónomo Reutilizable (`PackageCard`)
- **Objetivo**: Encapsular la representación y la interacción del paquete en un componente modular autónomo, implementando paso de parámetros tipados y emisión de eventos hacia el componente contenedor.
- **Implementación**:
  El componente `PackageCard` (`src/components/PackageCard.tsx`) implementa la filosofía de componentes puros:
  - **Entrada de Datos (`@Input`)**: Recibe el objeto inmutable `packageItem: WarehousePackage` y el modo de vista `viewMode: 'list' | 'grid'`.
  - **Salida de Eventos (`@Output`)**: Emite los eventos `onStatusChange(id, newStatus)` y `onDelete(id)` sin modificar directamente ningún estado global.
  - **Ergonomía Táctil y Estructura Vertical Unificada**: Siguiendo las directrices ergonómicas de almacén, todas las tarjetas mantienen una distribución vertical idéntica:
    1. Cabecera con Código de Seguimiento en tipografía monoespaciada en lo más alto.
    2. Insignias (*badges*) de Prioridad y Estado inmediatamente debajo.
    3. Hub de Destino con contenedor de altura fija garantizando alineación horizontal perfecta entre columnas.
    4. Datos operativos (Peso en kg y Hora de recepción).
    5. Botones de acción rápida anclados al fondo de la tarjeta (`INSPECCIONAR`, `RECHAZAR` y botón de papelera para eliminación con diálogo de confirmación).

```typescript
// src/components/PackageCard.tsx (Extracto de Interfaces y Eventos)
export interface PackageCardProps {
  packageItem: WarehousePackage;
  viewMode?: 'list' | 'grid';
  onStatusChange: (id: string, newStatus: PackageStatus) => void;
  onDelete?: (id: string) => void;
}

export const PackageCard: React.FC<PackageCardProps> = ({
  packageItem,
  viewMode = 'grid',
  onStatusChange,
  onDelete
}) => {
  // Manejo desacoplado de eventos
  const handleInspect = (e: React.MouseEvent) => {
    e.stopPropagation();
    onStatusChange(packageItem.id, 'INSPECTED');
  };

  const handleReject = (e: React.MouseEvent) => {
    e.stopPropagation();
    onStatusChange(packageItem.id, 'REJECTED');
  };
  // ... Renderizado declarativo con aria-label descriptivos
};
```

---

#### 4.3.4. Tarea 4: Auditoría y Adaptación de Accesibilidad (WCAG 2.1 AA) y Ergonomía
- **Objetivo**: Auditar la aplicación mediante Google Lighthouse, identificar incumplimientos frecuentes en interfaces industriales y corregirlos mediante HTML semántico y CSS accesible.
- **Resultados de la Auditoría**:
  La auditoría inicial arrojó deficiencias severas de contraste, dimensiones de objetivo táctil y carencia de atributos para lectores de pantalla. Tras aplicar las correcciones, la puntuación de **Accesibilidad alcanzó el 100/100**, **Prácticas Recomendadas 96-100/100** y **SEO 92/100**.

![Informe de Auditoría Lighthouse](docs/images/lighthouse_score.png)
*Figura 3: Puntuaciones oficiales de auditoría técnica en Google Lighthouse.*

#### Tabla Comparativa de Incumplimientos Normativos y Soluciones Técnicas:

| Criterio WCAG 2.1 Infringido | Nivel | Deficiencia Detectada Inicialmente | Solución Técnica Implementada en Código | Evidencia / Resultado |
| :--- | :---: | :--- | :--- | :--- |
| **1.4.3 Contraste Mínimo** | **AA** | Insignias de advertencia (`ion-badge color="warning"`) con texto blanco sobre amarillo presentando ratio $2.4:1$ (inferior al mínimo exigido de $4.5:1$). Textos secundarios con gris tenue. | Redefinición en `src/theme/variables.css` de variables CSS: `--ion-color-warning-contrast: #000000;`, fondos de tarjeta `#1e293b` y textos principales `#f8fafc`. | Ratio de contraste elevado a $> 7.8:1$, garantizando legibilidad en entornos oscuros de almacén. |
| **4.1.2 Nombre, Función, Valor** | **A** | Botones de inspección, rechazo y alternancia de vistas basados exclusivamente en iconos vectoriales carecían de nombre accesible interpretable por lectores de pantalla. | Incorporación sistemática de atributos `aria-label` descriptivos y contextuales: `aria-label="Marcar paquete LTK-4821-ES como INSPECCIONADO"`. | Lectores como NVDA o TalkBack verbalizan la acción y el bulto exacto. |
| **2.5.5 / 2.5.8 Tamaño del Objetivo Táctil** | **AA/AAA** | Botones con altura menor a $32$px y márgenes reducidos provocaban pulsaciones erróneas en operarios que utilizan guantes de trabajo o terminales rugerizados. | Ajuste en `PackageCard.css`: `min-height: 44px;`, flexbox proporcional (`flex: 1 1 0; min-width: 0;`) y separación táctil de seguridad de $12$px. | Área de contacto superior a $44 \times 44$ píxeles, cumpliendo la directiva de ergonomía industrial. |
| **2.4.7 Foco Visible** | **AA** | Al navegar mediante teclado o escáner PDA de radiofrecuencia, los elementos interactivos activos no mostraban indicador visual de foco. | Implementación de regla global en CSS: `:focus-visible { outline: 3px solid #38bdf8; outline-offset: 3px; }`. | Foco de alto contraste en azul cian visible inmediatamente durante el escaneo. |
| **3.1.1 Idioma de la Página** | **A** | El documento base indicaba `<html lang="en">` en una aplicación dirigida a centros logísticos hispanohablantes. | Modificación de `index.html` a `<html lang="es">` y adición de metadatos descriptivos en español. | Correcta pronunciación fonética por síntesis de voz en lectores de pantalla. |
| **1.4.4 Cambio de Tamaño del Texto** | **AA** | La etiqueta `<meta name="viewport">` contenía `user-scalable=no, maximum-scale=1.0`, bloqueando el zoom del usuario. | Eliminación de restricciones de escala, permitiendo ampliación de hasta el 200% sin ruptura de maquetación. | Cumplimiento total de adaptabilidad para operarios con fatiga o discapacidad visual. |

---

#### 4.3.5. Tarea 5: Interacción Crítica con IA y Refactorización Reactiva con RxJS
- **Objetivo**: Emplear herramientas de Inteligencia Artificial Generativa como asistente de desarrollo, demostrando juicio crítico, capacidad de depuración de software y prevención de fugas de memoria (*memory leaks*).

##### 1. Prompt Exacto Formulado a la IA:
> *"Necesito implementar un filtrado reactivo para la barra de búsqueda de paquetes en mi aplicación logística de almacén utilizando operadores de RxJS (debounceTime, distinctUntilChanged, switchMap). Genera el código para integrarlo en mi componente."*

##### 2. Código Proporcionado por la IA (Implementación Típica / Defectuosa):
```typescript
// CÓDIGO DEFECTUOSO GENERADO POR LA IA
import { Component, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';

export class PackageListComponent implements OnInit {
  searchTerm$ = new Subject<any>(); // ❌ DEFICIENCIA 1: Uso indiscriminado de 'any'
  filteredPackages: any[] = [];     // ❌ DEFICIENCIA 2: Ausencia de tipado estricto

  ngOnInit() {
    // ❌ DEFICIENCIA 3 (CRÍTICA): Fuga de Memoria (Memory Leak).
    // Suscripción abierta indefinidamente sin operador takeUntil ni desuscripción en el ciclo de vida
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

##### 3. Análisis Crítico Riguroso Redactado por el Alumno:
1. **Vulnerabilidad Crítica de Fuga de Memoria (*Memory Leak*)**:  
   El código proporcionado por la IA se suscribe al flujo reactivo directamente con `.subscribe()` en el cuerpo del método de inicialización, pero omite cualquier mecanismo de desuscripción al desmontar el componente (como `takeUntilDestroyed()`, `takeUntil(destroy$)` o `Subscription.unsubscribe()`). En un entorno de almacén, donde los operarios alternan constantemente entre vistas, listas y modales durante jornadas de 8 a 12 horas, cada re-renderizado crea una suscripción huérfana en memoria que retiene referencias al DOM y al componente. Esto satura el recolector de basura (*Garbage Collector*) y culmina inevitablemente en el colapso del navegador por falta de memoria (*Out of Memory crash*).
2. **Pérdida Total de Seguridad de Tipos**:  
   La propuesta de la IA recurre al tipo prohibido `any` (`Subject<any>`, `event: any`, `any[]`), vulnerando frontalmente la directiva `"strict": true` estipulada en `tsconfig.json`. La ausencia de tipado expone la aplicación a errores en tiempo de ejecución (`TypeError: Cannot read properties of undefined`) al acceder a propiedades de `WarehousePackage`.
3. **Análisis de Primitivas Modernas de Reactividad**:  
   El uso de `switchMap` es idóneo para cancelar peticiones HTTP asíncronas concurrentes; sin embargo, en colecciones en memoria, acoplar la vista a un `Subject` sin encapsulación añade complejidad innecesaria. La solución óptima consiste en encapsular la lógica en un Hook reutilizable (`useReactiveFilter`) que gestione internamente el ciclo de vida de los flujos mediante un `destroy$` disparado en la función de limpieza de `useEffect`.

##### 4. Código Refactorizado, Seguro en Memoria y Tipado en Modo Estricto (`src/hooks/useReactiveFilter.ts`):
```typescript
import { useState, useEffect, useRef } from 'react';
import { Subject, of } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, takeUntil } from 'rxjs/operators';
import { WarehousePackage, PackagePriority } from '../models/package.model';

export interface ReactiveFilterOptions {
  readonly debounceMs?: number;
  readonly priorityFilter: PackagePriority | 'ALL';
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
    // Subject de control para cancelar la suscripción reactiva al desmontar el componente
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
        // Garantía matemática contra Memory Leaks: cancela la suscripción cuando destroy$ emite
        takeUntil(destroy$)
      )
      .subscribe({
        next: (results: WarehousePackage[]) => setFilteredPackages(results),
        error: (err: unknown) => console.error('[useReactiveFilter] Error en pipeline:', err)
      });

    // Cleanup: Función ejecutada al desmontar el hook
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

#### 4.3.6. Módulo DevOps: Contenedorización Multi-Stage con Docker, Nginx y Emulación Cloud AWS
- **Objetivo**: Garantizar el despliegue local reproducible, eficiente y conforme a estándares empresariales de computación en la nube.
- **Implementación**:
  1. **Construcción Multi-Stage (`Dockerfile`)**:
     - **Etapa 1 (Builder)**: Utiliza `node:22-alpine` para instalar dependencias con `npm ci` y ejecutar `npm run build` con TypeScript estricto.
     - **Etapa 2 (Runtime)**: Utiliza `nginx:1.27-alpine` (imagen de tan solo 23 MB), copiando únicamente los archivos de distribución compilados en `/usr/share/nginx/html`.
  2. **Configuración de Alto Rendimiento Nginx (`nginx.conf`)**:
     - Enrutamiento SPA con directiva `try_files $uri $uri/ /index.html;` para evitar errores 404 en recargas de página.
     - Compresión gzip activada para transferencias ultra-rápidas en redes de almacén.
     - Cabeceras de seguridad HTTP (`X-Frame-Options`, `X-Content-Type-Options`, `X-XSS-Protection`).
     - Caché inmutable (`Cache-Control: public, max-age=31536000, immutable`) para activos empaquetados en `/assets/`.
     - Endpoint de sonda de salud (*Healthcheck*) en `/healthz`.
  3. **Emulación Cloud AWS S3 (LocalStack)**:
     - Mediante `docker-compose.yml`, se orquesta **LocalStack** en el puerto `4566` simulando los servicios de AWS.
     - Un contenedor orquestado `aws-s3-deployer` crea automáticamente el bucket `s3://logitrack-express-bucket`, activa el modo *Static Website Hosting* y sincroniza los ficheros de la aplicación (`aws s3 sync`).
  4. **Scripts Automatizados de Despliegue**:
     - `scripts/deploy-aws-emulator.ps1` (PowerShell para Windows) y `scripts/deploy-aws-emulator.sh` (Bash para Linux/macOS) que compilan, levantan los contenedores y verifican la disponibilidad en segundos.

```yaml
# Extracto de docker-compose.yml
services:
  logitrack-web:
    build:
      context: .
      dockerfile: Dockerfile
    container_name: logitrack-web
    ports:
      - "8080:80"
    healthcheck:
      test: ["CMD", "wget", "-q", "-O", "/dev/null", "http://localhost/healthz"]
      interval: 10s
      timeout: 3s
      retries: 3
    restart: unless-stopped

  aws-emulator:
    image: localstack/localstack:3.8.0
    container_name: logitrack-aws-emulator
    ports:
      - "4566:4566"
    environment:
      - SERVICES=s3
```

---

#### 4.3.7. Persistencia Cloud con Supabase y Estrategia de Resiliencia Offline
- **Objetivo**: Dotar a la aplicación de una base de datos relacional PostgreSQL en la nube y asegurar la operatividad ante microcortes de red en la nave industrial.
- **Implementación**:
  - En **Supabase Cloud**, se creó la tabla relacional `public.packages` con claves primarias UUID, validaciones de integridad referencial y restricciones `CHECK` para las enumeraciones de prioridad y estado.
  - Se configuraron políticas de seguridad por fila (**Row Level Security - RLS**) permitiendo lectura y escritura anónima controlada (`anon key`).
  - En el cliente frontend (`src/services/package.service.ts`), las operaciones de lectura y actualización intentan primero la sincronización en la nube; si la red falla o las variables no están presentes, el servicio conmuta automáticamente a una colección en memoria inmutable, garantizando que el operario nunca quede bloqueado.

![Configuración de Variables de Entorno en Vercel](docs/images/vercel_env.png)
*Figura 4: Panel de configuración de variables de entorno seguras (URL y AnonKey de Supabase) en Vercel.*

---

#### 4.3.8. Optimización de Rendimiento Web Vitals y Despliegue en Vercel
Durante la fase de optimización final en producción sobre Vercel, se realizaron las siguientes mejoras técnicas de rendimiento (*Core Web Vitals*):
1. **Eliminación del Plugin Legacy**: Se retiró `@vitejs/plugin-legacy`, eliminando la inyección de polyfills redundantes para navegadores obsoletos y reduciendo el tiempo de build de 14.5 segundos a 0.5 segundos.
2. **División Manual de Chunks (*Code Splitting*)**: En `vite.config.ts`, se segmentaron las dependencias pesadas mediante `rollupOptions.output.manualChunks` en módulos independientes (`vendor-react`, `vendor-ionic-react`, `vendor-supabase`, `vendor-rxjs`, `vendor-ionicons`), facilitando la descarga en paralelo y la caché eficiente en el navegador.
3. **Minificación Avanzada con Terser**: Configuración de Terser eliminando llamadas `console.log` y comentarios en producción (`drop_console: true`).
4. **Erradicación del Cambio Acumulativo de Diseño (CLS)**: Se inyectó CSS crítico en el `<head>` de `index.html` reservando las dimensiones fijas de la cabecera y la barra de métricas, y se aplicó la propiedad moderna `content-visibility: auto; contain-intrinsic-size: 0 280px;` sobre las tarjetas de paquetes. Esto redujo el indicador de **Cumulative Layout Shift (CLS) de 0.352 a 0.00**.
5. **Prevención de Reflow Forzado (*Forced Reflow*)**: La detección del tema preferido del sistema se trasladó de un hook tardío a un script síncrono previo a la renderización en el `<head>`, erradicando el parpadeo de pantalla (*Flash of Unstyled Content - FOUC*).

---

## 5. CONCLUSIONES

El desarrollo del proyecto **LogiTrack Express** ha permitido consolidar una visión integral, avanzada y profesional de la ingeniería de desarrollo de interfaces de usuario para entornos industriales, alcanzando las siguientes conclusiones:

1. **Eficiencia de la Arquitectura Desacoplada**: La separación nítida entre la capa de presentación (componentes puros de Ionic React) y la lógica de negocio (servicios reactivos y hooks personalizados) garantiza una base de código modular, altamente testeable (con 20 pruebas unitarias superadas con éxito) y preparada para su evolución tecnológica.
2. **Importancia Crítica de la Accesibilidad en la Industria**: La accesibilidad no es un añadido estético, sino un requisito funcional indispensable en entornos industriales. La aplicación rigurosa de las pautas WCAG 2.1 AA (contrastes superiores a 7:1, áreas de pulsación táctil $\ge 44$px e hitos ARIA) no solo permite alcanzar un resultado de **100/100 en Google Lighthouse**, sino que previene accidentes laborales y fatiga visual en los operarios.
3. **Uso Responsable y Crítico de la Inteligencia Artificial**: La interacción con modelos de IA generativa demostró que, si bien son aceleradores extraordinarios de productividad, requieren una supervisión técnica experta. El código generado por la IA contenía una fuga de memoria crítica por suscripción abierta que hubiera inutilizado los terminales de almacén tras unas horas de uso. La capacidad de detectar el fallo, justificar técnicamente su causa y refactorizarlo con `takeUntil` valida el dominio de las competencias del ciclo.
4. **Madurez DevOps en el Frontend**: La incorporación de Docker multi-stage, Nginx optimizado, emulación de AWS con LocalStack y CI/CD con GitHub Actions demuestra que el desarrollo de interfaces actual está íntimamente ligado a la infraestructura y a la entrega continua de software de alta calidad.

---

## 6. LÍNEAS DE INVESTIGACIÓN FUTURAS

Como vías de evolución para futuras versiones de la plataforma LogiTrack Express, se proponen las siguientes líneas de trabajo:
1. **Integración de Escaneo Láser y Cámara Nativa mediante Capacitor**: Implementar el plugin `@capacitor-community/barcode-scanner` para permitir el escaneo de códigos de barras y códigos QR en tiempo real mediante la cámara del dispositivo móvil o escáneres de hardware dedicados (Zebra / Honeywell).
2. **Sincronización Bidireccional en Tiempo Real con Supabase Realtime (WebSockets)**: Habilitar canales de escucha activa (*Postgres Changes*) para que las modificaciones de estado realizadas por un operario en cinta transportadora se reflejen instantáneamente en los monitores de supervisión de los jefes de turno sin necesidad de refrescar la pantalla.
3. **Modo Offline con Almacenamiento Local Indexado (IndexedDB)**: Integrar una base de datos local embebida en el cliente (como RxDB o WatermelonDB) con sincronización en segundo plano mediante *Service Workers* y Background Sync API, asegurando una resiliencia total frente a caídas prolongadas de la red inalámbrica.
4. **Reconocimiento Óptico de Caracteres (OCR) en el Dispositivo**: Integrar modelos ligeros de visión artificial (TensorFlow Lite o MediaPipe) para el reconocimiento automático de albaranes de entrega y etiquetas deterioradas directamente en el dispositivo cliente.

---

## 7. BIBLIOGRAFÍA Y REFERENCIAS NORMATIVAS

1. **W3C (World Wide Web Consortium)** (2018). *Web Content Accessibility Guidelines (WCAG) 2.1*. Recomendación Oficial W3C. Recuperado de: `https://www.w3.org/TR/WCAG21/`
2. **Ionic Framework Documentation** (2024). *Ionic React Components and Lifecycle Architecture*. Ionic Documentation. Recuperado de: `https://ionicframework.com/docs/react`
3. **ReactiveX / RxJS** (2024). *RxJS Core Concepts, Operators and Memory Leak Prevention*. ReactiveX. Recuperado de: `https://rxjs.dev/guide/overview`
4. **React Documentation** (2024). *React 19 Hooks and Component-Driven Design*. Meta Platforms Inc. Recuperado de: `https://react.dev/`
5. **Supabase Documentation** (2024). *Supabase JavaScript Client, PostgreSQL and Row Level Security*. Supabase Inc. Recuperado de: `https://supabase.com/docs`
6. **Google Chrome Developers** (2024). *Optimize Core Web Vitals: LCP, FID/INP, and CLS*. Google Developers. Recuperado de: `https://web.dev/explore/metrics`
7. **Docker Inc.** (2024). *Best practices for building Docker multi-stage images for web applications*. Docker Documentation. Recuperado de: `https://docs.docker.com/build/building/multi-stage/`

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
- **Equilibrio entre Diseño Visual y Accesibilidad Estricta**: Lograr una estética industrial moderna y atractiva manteniendo ratios de contraste superiores a 7:1 en todos los estados y componentes interactivos.

### 9.3. Retos Personales
- **Gestión Integral del Tiempo y Enfoque Multidisciplinar**: Coordinar simultáneamente el diseño de la interfaz, el tipado en TypeScript, la arquitectura reactiva de RxJS, la configuración de contenedores Docker y la optimización de métricas web exigió una planificación metódica y rigurosa.
- **Desarrollo del Sentido Crítico ante Soluciones de IA**: Superar la tentación de aceptar código generado automáticamente, adoptando una postura de auditoría técnica que permitió detectar fallos sutiles pero devastadores en producción.

### 9.4. Agradecimientos
Quiero expresar mi sincero agradecimiento al equipo docente del módulo de **Desarrollo de Interfaces** de la Universidad Antonio de Nebrija por el diseño de una práctica práctica y alineada con los desafíos reales de la industria tecnológica, así como a la comunidad de código abierto de Ionic, React y RxJS por proporcionar herramientas de desarrollo de excelencia mundial.
