const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');

function toBase64(filePath) {
  if (!fs.existsSync(filePath)) return '';
  const ext = path.extname(filePath).replace('.', '');
  const mime = ext === 'gif' ? 'image/gif' : (ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : 'image/png');
  const buffer = fs.readFileSync(filePath);
  return `data:${mime};base64,${buffer.toString('base64')}`;
}

const imgNebrija = toBase64('docs/images/nebrija_logo.png');
const imgGridDark = toBase64('docs/images/real_desktop_grid.png');
const imgDesktopDark = toBase64('docs/images/real_desktop_dark.png');
const imgMobile = toBase64('docs/images/real_mobile.png');
const imgAddModal = toBase64('docs/images/real_add_modal.png');
const imgAfterInspect = toBase64('docs/images/real_after_inspect.png');
const imgTerminal = toBase64('docs/images/real_ci_checks.png');
const imgDockerPs = toBase64('docs/images/real_docker_ps.png');
const imgDockerBuild = toBase64('docs/images/real_docker_build.png');
const imgDockerS3 = toBase64('docs/images/real_docker_s3.png');
const imgCiChecks = toBase64('docs/images/real_ci_checks.png');
const imgDockerApp = toBase64('docs/images/real_docker_app_8080.png');
const imgStructure = toBase64('docs/images/real_project_structure.png');
const imgDockerTerminal = toBase64('docs/images/real_docker_terminal.png');
const imgLighthouseScore = toBase64('docs/images/lighthouse_score.png');
const imgLighthouseDocker = toBase64('docs/images/lighthouse_docker_localhost.png');
const imgVercelEnv = toBase64('docs/images/vercel_env.png');

const htmlContent = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <title>Memoria Técnica - LogiTrack Express - Pablo Soriano Martínez</title>
  <style>
    @page {
      size: A4;
      margin: 16mm 14mm 18mm 14mm;
    }
    
    * {
      box-sizing: border-box;
      -webkit-print-color-adjust: exact !important;
      print-color-adjust: exact !important;
    }

    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      font-size: 9.5pt;
      line-height: 1.5;
      color: #1e293b;
      background: #ffffff;
      margin: 0;
      padding: 0;
    }

    /* Portada */
    .portada {
      page-break-after: always;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      height: 94vh;
      text-align: center;
      padding: 15px 10px;
    }

    .portada-header {
      margin-top: 15px;
    }

    .nebrija-brand {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 15px;
      margin-bottom: 25px;
    }

    .nebrija-logo {
      height: 75px;
      width: auto;
    }

    .nebrija-institution {
      text-align: left;
      border-left: 3px solid #002b49;
      padding-left: 15px;
    }

    .nebrija-institution h2 {
      font-size: 13.5pt;
      font-weight: 700;
      color: #002b49;
      margin: 0;
      letter-spacing: 0.5px;
      border: none;
      padding: 0;
    }

    .nebrija-institution h3 {
      font-size: 9.5pt;
      font-weight: 500;
      color: #64748b;
      margin: 2px 0 0 0;
    }

    .portada-title-container {
      margin: 30px 0;
    }

    .badge-doc {
      display: inline-block;
      background: #002b49;
      color: #ffffff;
      font-size: 8.5pt;
      font-weight: 600;
      padding: 4px 14px;
      border-radius: 20px;
      letter-spacing: 1.5px;
      text-transform: uppercase;
      margin-bottom: 12px;
    }

    .portada-title {
      font-size: 21pt;
      font-weight: 800;
      color: #0f172a;
      line-height: 1.25;
      margin: 0 0 12px 0;
      border: none;
      padding: 0;
    }

    .portada-subtitle {
      font-size: 11.5pt;
      font-weight: 500;
      color: #2563eb;
      margin: 0;
      line-height: 1.4;
      border: none;
      padding: 0;
    }

    .abstract-box {
      background: #f8fafc;
      border: 1px solid #e2e8f0;
      border-left: 4px solid #2563eb;
      border-radius: 6px;
      padding: 12px 16px;
      text-align: justify;
      margin: 20px 0;
      font-size: 8.5pt;
      color: #334155;
      line-height: 1.45;
    }

    .abstract-box strong {
      color: #0f172a;
    }

    .portada-meta {
      background: #f1f5f9;
      border-radius: 8px;
      padding: 14px 18px;
      margin-top: auto;
      text-align: left;
      font-size: 9pt;
    }

    .meta-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px 20px;
    }

    .meta-item {
      display: flex;
      flex-direction: column;
    }

    .meta-label {
      font-size: 7.5pt;
      font-weight: 600;
      text-transform: uppercase;
      color: #64748b;
      letter-spacing: 0.5px;
    }

    .meta-value {
      font-size: 9pt;
      font-weight: 600;
      color: #0f172a;
    }

    .links-box {
      margin-top: 8px;
      padding-top: 8px;
      border-top: 1px dashed #cbd5e1;
      display: flex;
      justify-content: space-between;
      font-size: 8pt;
    }

    .links-box a {
      color: #2563eb;
      text-decoration: none;
      font-weight: 600;
    }

    /* Headings */
    h1, h2, h3, h4 {
      color: #0f172a;
      page-break-after: avoid;
    }

    h1 {
      font-size: 14pt;
      font-weight: 700;
      border-bottom: 2px solid #002b49;
      padding-bottom: 4px;
      margin-top: 22px;
      margin-bottom: 12px;
      color: #002b49;
    }

    h2 {
      font-size: 11.5pt;
      font-weight: 700;
      margin-top: 18px;
      margin-bottom: 8px;
      color: #1e3a8a;
      border-bottom: 1px solid #e2e8f0;
      padding-bottom: 3px;
    }

    h3 {
      font-size: 10pt;
      font-weight: 600;
      margin-top: 14px;
      margin-bottom: 6px;
      color: #334155;
    }

    p {
      margin: 0 0 8px 0;
      text-align: justify;
    }

    /* Listas */
    ul, ol {
      margin: 0 0 10px 0;
      padding-left: 20px;
    }

    li {
      margin-bottom: 3px;
    }

    /* Tablas */
    table {
      width: 100%;
      border-collapse: collapse;
      margin: 12px 0 16px 0;
      font-size: 8pt;
      page-break-inside: avoid;
    }

    th, td {
      border: 1px solid #cbd5e1;
      padding: 6px 9px;
      text-align: left;
      vertical-align: top;
    }

    th {
      background-color: #002b49;
      color: #ffffff;
      font-weight: 600;
      letter-spacing: 0.3px;
    }

    tr:nth-child(even) td {
      background-color: #f8fafc;
    }

    /* Bloques de Código */
    pre {
      background-color: #0f172a;
      color: #f8fafc;
      padding: 10px 12px;
      border-radius: 6px;
      font-family: "Cascadia Code", Consolas, "Courier New", monospace;
      font-size: 7.5pt;
      line-height: 1.4;
      overflow-x: hidden;
      white-space: pre-wrap;
      word-break: break-word;
      margin: 8px 0 12px 0;
      border-left: 4px solid #38bdf8;
      page-break-inside: avoid;
    }

    code {
      font-family: "Cascadia Code", Consolas, "Courier New", monospace;
      font-size: 8pt;
      background-color: #f1f5f9;
      color: #0f172a;
      padding: 1px 4px;
      border-radius: 4px;
      border: 1px solid #e2e8f0;
    }

    pre code {
      background-color: transparent;
      color: inherit;
      padding: 0;
      border: none;
      font-size: 7.5pt;
    }

    /* Figuras e Imágenes */
    .figure-container {
      margin: 14px 0;
      text-align: center;
      page-break-inside: avoid;
    }

    .figure-container img {
      max-width: 90%;
      max-height: 280px;
      border-radius: 6px;
      border: 1px solid #cbd5e1;
      box-shadow: 0 2px 4px rgba(0,0,0,0.06);
    }

    .figure-caption {
      font-size: 7.5pt;
      color: #64748b;
      margin-top: 5px;
      font-style: italic;
    }

    .img-grid-two {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 12px;
      margin: 12px 0;
      page-break-inside: avoid;
    }

    .img-grid-two img {
      width: 100%;
      height: auto;
      max-height: 190px;
      object-fit: contain;
      border-radius: 6px;
      border: 1px solid #cbd5e1;
    }

    /* Callouts / Alertas */
    .callout {
      background-color: #eff6ff;
      border-left: 4px solid #3b82f6;
      padding: 8px 12px;
      border-radius: 4px;
      margin: 10px 0;
      font-size: 8pt;
      page-break-inside: avoid;
    }

    .callout-success {
      background-color: #f0fdf4;
      border-left-color: #22c55e;
    }

    .page-break {
      page-break-before: always;
    }

    /* Índice Paginado */
    .toc-container {
      page-break-after: always;
    }

    .toc-item {
      display: flex;
      justify-content: space-between;
      padding: 3.5px 0;
      border-bottom: 1px dotted #cbd5e1;
      font-size: 8.5pt;
    }
    
    .toc-item.level-1 {
      font-weight: 700;
      color: #002b49;
      margin-top: 5px;
      border-bottom: 1px solid #94a3b8;
    }

    .toc-item.level-2 {
      padding-left: 14px;
      color: #334155;
    }

    .toc-item.level-3 {
      padding-left: 28px;
      color: #64748b;
      font-size: 8pt;
    }
  </style>
</head>
<body>

  <!-- PORTADA OFICIAL NEBRIJA -->
  <div class="portada">
    <div class="portada-header">
      <div class="nebrija-brand">
        ${imgNebrija ? `<img src="${imgNebrija}" alt="Nebrija Universidad" class="nebrija-logo">` : ''}
        <div class="nebrija-institution">
          <h2>UNIVERSIDAD ANTONIO DE NEBRIJA</h2>
          <h3>CENTRO DE ESTUDIOS PROFESIONALES | INSTITUTO PROFESIONAL NEBRIJA</h3>
        </div>
      </div>
      <div class="badge-doc">MEMORIA TÉCNICA OFICIAL</div>
    </div>

    <div class="portada-title-container">
      <h1 class="portada-title">CONSTRUCCIÓN DE INTERFACES HÍBRIDAS REACTIVAS Y ACCESIBLES</h1>
      <h2 class="portada-subtitle">LogiTrack Express: Gestión y Clasificación de Paquetes en Cinta Transportadora con Ionic React, TypeScript, RxJS y Supabase</h2>
    </div>

    <div class="abstract-box">
      <strong>RESUMEN EJECUTIVO (ABSTRACT):</strong><br>
      Esta memoria documenta el desarrollo de <strong>LogiTrack Express</strong>, una interfaz híbrida para operarios de almacén en cinta transportadora. El enunciado de la actividad plantea Ionic/Angular, pero el proyecto se ha implementado en <strong>Ionic React 19 + TypeScript estricto (<code>strict: true</code>) + Vite</strong>, manteniendo los objetivos de las 5 tareas. La solución incluye modelo <code>WarehousePackage</code>, servicio singleton reactivo <code>PackageService</code> con fallback local y sincronización Supabase, vista declarativa <code>Home.tsx</code>, componente reutilizable <code>PackageCard</code> con props/callbacks tipados, mejoras de accesibilidad WCAG 2.1 AA y filtrado reactivo con RxJS (<code>debounceTime</code>, <code>distinctUntilChanged</code>, <code>switchMap</code>, <code>takeUntil</code>). Se adjuntan evidencias reales de ejecución local, verificación TypeScript, 20 tests unitarios aprobados y build de producción.
    </div>

    <div class="portada-meta">
      <div class="meta-grid">
        <div class="meta-item">
          <span class="meta-label">Alumno / Desarrollador</span>
          <span class="meta-value">Pablo Soriano Martínez</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Módulo Profesional</span>
          <span class="meta-value">Desarrollo de Interfaces (Código 0488)</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Ciclo Formativo</span>
          <span class="meta-value">2º CFGS Desarrollo de Aplicaciones Multiplataforma (DAM)</span>
        </div>
        <div class="meta-item">
          <span class="meta-label">Curso Académico & Evaluación</span>
          <span class="meta-value">Curso 2026/2027 — 1ª Evaluación Ordinaria</span>
        </div>
      </div>
      <div class="links-box">
        <span><strong>Repositorio GitHub:</strong> <a href="https://github.com/PabloSorMar/Actividad2Individual.git">https://github.com/PabloSorMar/Actividad2Individual.git</a></span>
        <span><strong>Despliegue Vercel:</strong> <a href="https://actividad2-individual.vercel.app/">https://actividad2-individual.vercel.app/</a></span>
      </div>
    </div>
  </div>

  <!-- ÍNDICE PAGINADO -->
  <div class="toc-container">
    <h1>ÍNDICE GENERAL DEL PROYECTO</h1>
    <div style="margin-top: 15px;">
      <div class="toc-item level-1"><span>1. JUSTIFICACIÓN DEL PROYECTO</span><span>Pág. 3</span></div>
      <div class="toc-item level-1"><span>2. INTRODUCCIÓN Y CONTEXTO INDUSTRIAL</span><span>Pág. 3</span></div>
      <div class="toc-item level-1"><span>3. OBJETIVOS DEL PROYECTO</span><span>Pág. 4</span></div>
      <div class="toc-item level-2"><span>3.1. Objetivo General</span><span>Pág. 4</span></div>
      <div class="toc-item level-2"><span>3.2. Objetivos Específicos</span><span>Pág. 4</span></div>
      <div class="toc-item level-1"><span>4. DESARROLLO TÉCNICO DEL PROYECTO</span><span>Pág. 4</span></div>
      <div class="toc-item level-2"><span>4.1. Fundamentación Teórica y Arquitectura de Software</span><span>Pág. 4</span></div>
      <div class="toc-item level-2"><span>4.2. Materiales, Herramientas y Metodología</span><span>Pág. 4</span></div>
      <div class="toc-item level-2"><span>4.3. Resultados y Análisis Técnico por Tareas</span><span>Pág. 6</span></div>
      <div class="toc-item level-3"><span>4.3.1. Tarea 1: Andamiaje, Arquitectura y Modelo de Datos</span><span>Pág. 6</span></div>
      <div class="toc-item level-3"><span>4.3.2. Tarea 2: Construcción de la Vista Declarativa y Enlace de Datos</span><span>Pág. 8</span></div>
      <div class="toc-item level-3"><span>4.3.3. Tarea 3: Desarrollo del Componente Visual Reutilizable (PackageCard)</span><span>Pág. 11</span></div>
      <div class="toc-item level-3"><span>4.3.4. Tarea 4: Auditoría y Adaptación de Accesibilidad (WCAG 2.1 AA)</span><span>Pág. 12</span></div>
      <div class="toc-item level-3"><span>4.3.5. Tarea 5: Interacción Crítica con IA y Refactorización Reactiva con RxJS</span><span>Pág. 13</span></div>
      <div class="toc-item level-3"><span>4.4. Deploy local Docker + AWS Emulator - CI/CD</span><span>Pág. 16</span></div>
      <div class="toc-item level-3"><span>4.5. Persistencia Supabase y Resiliencia Offline</span><span>Pág. 22</span></div>
      <div class="toc-item level-3"><span>4.6. Evidencias de Ejecución y Verificación</span><span>Pág. 23</span></div>
      <div class="toc-item level-1"><span>5. CONCLUSIONES</span><span>Pág. 24</span></div>
      <div class="toc-item level-1"><span>6. LÍNEAS DE INVESTIGACIÓN FUTURAS</span><span>Pág. 24</span></div>
      <div class="toc-item level-1"><span>7. BIBLIOGRAFÍA Y REFERENCIAS NORMATIVAS</span><span>Pág. 24</span></div>
      <div class="toc-item level-1"><span>8. ANEXOS TÉCNICOS</span><span>Pág. 25</span></div>
      <div class="toc-item level-2"><span>Anexo A: Estructura de Ficheros del Repositorio</span><span>Pág. 25</span></div>
      <div class="toc-item level-2"><span>Anexo B: Script SQL DDL y Políticas RLS en Supabase</span><span>Pág. 25</span></div>
      <div class="toc-item level-1"><span>9. OTROS PUNTOS</span><span>Pág. 25</span></div>
      <div class="toc-item level-2"><span>9.1. Aportaciones Personales (Pág. 25) | 9.2. Retos Profesionales (Pág. 25) | 9.3. Retos Personales (Pág. 26)</span><span>Pág. 25-26</span></div>
    </div>
  </div>

  <!-- CUERPO PRINCIPAL DEL DOCUMENTO -->
  <div>
    <h1>1. JUSTIFICACIÓN DEL PROYECTO</h1>
    <p>
      En el panorama industrial y logístico actual, la digitalización en tiempo real de los procesos de recepción y clasificación de mercancías constituye un factor determinante de competitividad. Las cintas transportadoras mecanizadas procesan cientos de bultos por minuto, obligando a los operarios a inspeccionar especificaciones, verificar tolerancias de peso y validar destinos en fracciones de segundo.
    </p>
    <p>
      Tradicionalmente, las aplicaciones para terminales de almacén se construían como sistemas monolíticos nativos con altos costes de desarrollo, ciclos de actualización lentos y una deficiente interoperabilidad ante la heterogeneidad de dispositivos (pistolas de radiofrecuencia, tablets industriales, monitores de cinta y teléfonos móviles).
    </p>
    <p>
      La adopción del framework híbrido <strong>Ionic Framework (v8+)</strong> junto con <strong>React 19</strong> y <strong>TypeScript estricto</strong> permite implementar la filosofía <em>Write Once, Run Everywhere</em> con rendimiento nativo. Esta combinación tecnológica garantiza:
    </p>
    <ul>
      <li><strong>Separación vista/lógica:</strong> Componentes React presentacionales, hooks para lógica de UI y servicio singleton para datos.</li>
      <li><strong>Tipado estricto:</strong> TypeScript <code>strict: true</code> evita <code>any</code> y errores de contrato en modelos y eventos.</li>
      <li><strong>Reactividad segura:</strong> RxJS con <code>debounceTime</code>, <code>distinctUntilChanged</code>, <code>switchMap</code> y <code>takeUntil</code> evita trabajo redundante y fugas de memoria.</li>
      <li><strong>Resiliencia de datos:</strong> Supabase cuando está configurado; fallback local inmutable cuando no hay red/configuración.</li>
    </ul>

    <h1>2. INTRODUCCIÓN Y CONTEXTO INDUSTRIAL</h1>
    <p>
      La corporación de distribución <strong>"LogiTrack Express"</strong> gestiona una red intermodal de clasificación paquetera que conecta sus centros nodales (<em>Hubs</em>) principales: Madrid Central (Getafe), Barcelona Nord (Zona Franca), Zaragoza PLAZA, Bilbao Puerto (Zierbena), Sevilla Este (La Rinconada) y Valencia Sur (Riba-roja).
    </p>
    <p>
      En el muelle de carga, cada paquete que ingresa por cinta mecánica presenta un código de seguimiento normalizado (formato internacional <code>LTK-XXXX-ES</code>), un hub de destino, peso calibrado en kilogramos, prioridad logística (<code>CRITICAL</code>, <code>STANDARD</code>, <code>LOW</code>) y una marca de tiempo.
    </p>
    <p>
      Las condiciones operativas en las que se desenvuelve el personal de almacén imponen restricciones ergonómicas estrictas:
    </p>
    <ul>
      <li><strong>Ambientes de baja iluminación y alto contraste:</strong> Zonas de tránsito de naves logísticas donde pantallas con bajo contraste provocan fatiga visual y errores de clasificación.</li>
      <li><strong>Manipulación con guantes y estrés táctil:</strong> Se requieren zonas de pulsación táctil sobredimensionadas (&ge; 44px) para evitar pulsaciones erróneas involuntarias.</li>
      <li><strong>Decisiones operativas inmediatas:</strong> Dos acciones críticas con retroalimentación inmediata: marcar como <strong>INSPECCIONADO</strong> (aprobado para carga) o <strong>RECHAZADO</strong> (desviado al circuito de incidencias).</li>
    </ul>

    <div class="page-break"></div>

    <h1>3. OBJETIVOS DEL PROYECTO</h1>

    <h2>3.1. Objetivo General</h2>
    <p>
      Diseñar, desarrollar, auditar formalmente bajo normativas de accesibilidad universal WCAG 2.1 AA y desplegar en producción la interfaz híbrida reactiva de <strong>LogiTrack Express</strong>, asegurando una experiencia de usuario ergonómica, resiliente, modular y libre de fugas de memoria.
    </p>

    <h2>3.2. Objetivos Específicos</h2>
    <ol>
      <li><strong>Tarea 1 - Andamiaje y modelo:</strong> Configurar Ionic React + TypeScript estricto, definir <code>WarehousePackage</code> y <code>PackageService</code>.</li>
      <li><strong>Tarea 2 - Vista declarativa:</strong> Construir <code>Home.tsx</code> con búsqueda, métricas, filtros, renderizado declarativo y estados vacíos.</li>
      <li><strong>Tarea 3 - Componente reutilizable:</strong> Implementar <code>PackageCard</code> con props tipadas y callbacks tipados (<code>onStatusChange</code>/<code>onDelete</code>).</li>
      <li><strong>Tarea 4 - Accesibilidad WCAG 2.1 AA:</strong> Aplicar ARIA, foco visible, contraste, tamaño táctil, idioma y zoom; documentar auditoría.</li>
      <li><strong>Tarea 5 - IA y RxJS:</strong> Auditar código IA, detectar fugas/<code>any</code>, e integrar hook React con <code>takeUntil</code>.</li>
    </ol>
    <div class="callout"><strong>Adaptación de stack:</strong> El enunciado menciona Angular; se traduce a React: <code>@Input</code>→props, <code>@Output</code>→callbacks, <code>@for/@if</code>→JSX, ciclo Angular→hooks React.</div>

    <h1>4. DESARROLLO TÉCNICO DEL PROYECTO</h1>

    <h2>4.1. Fundamentación Teórica y Arquitectura de Software</h2>
    <p>
      El sistema se diseñó bajo el patrón arquitectónico <strong>MVVM (Model-View-ViewModel)</strong> combinado con una <strong>Arquitectura Dirigida por Componentes (Component-Driven Architecture)</strong>, asegurando el desacoplamiento total entre las capas:
    </p>
    <ul>
      <li><strong>Capa de Modelo (Model):</strong> Estructuras de datos inmutables y tipado cerrado con uniones discriminadas (<code>package.model.ts</code>).</li>
      <li><strong>Capa de Servicio y Persistencia (ViewModel / Service Layer):</strong> Patrón Singleton con patrón Observer reactivo (<code>package.service.ts</code>), integración con cliente REST de Supabase y repositorio inmutable en memoria con <code>Object.freeze()</code>.</li>
      <li><strong>Capa de Filtrado Reactivo (Logic / Hook Layer):</strong> Hook desacoplado (<code>useReactiveFilter.ts</code>) que gestiona flujos continuos de búsqueda mediante operadores funcionales de RxJS (<code>debounceTime</code>, <code>distinctUntilChanged</code>, <code>switchMap</code>, <code>takeUntil</code>).</li>
      <li><strong>Capa de Vista (View):</strong> Vista contenedora declarativa (<code>Home.tsx</code>) y componentes visuales puros y reutilizables (<code>PackageCard.tsx</code>).</li>
    </ul>

    <div class="callout callout-success">
      <strong>Garantía de Inmutabilidad y Desacoplamiento:</strong> Los componentes visuales jamás mutan el estado global ni invocan directamente APIs de red; delegan las peticiones al servicio y reciben las colecciones actualizadas de manera reactiva y unidireccional.
    </div>

    <h2>4.2. Materiales, Herramientas y Metodología</h2>
    <p>
      Para la consecución de los objetivos técnicos se ha utilizado un stack tecnológico puntero, seleccionado minuciosamente por su fiabilidad en entornos de misión crítica:
    </p>

    <table>
      <thead>
        <tr>
          <th>Herramienta / Tecnología</th>
          <th>Versión</th>
          <th>Función en el Proyecto</th>
          <th>Justificación de Elección</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Node.js LTS</strong></td>
          <td>v24.21.0</td>
          <td>Entorno de ejecución de herramientas y scripts</td>
          <td>Motor V8 de máximo rendimiento y compatibilidad ESM completa.</td>
        </tr>
        <tr>
          <td><strong>Ionic Framework</strong></td>
          <td>v8.4.1</td>
          <td>Biblioteca de componentes visuales adaptativos</td>
          <td>Componentes UI nativos optimizados para interacción táctil e interfaces híbridas.</td>
        </tr>
        <tr>
          <td><strong>React & React DOM</strong></td>
          <td>v19.0.0</td>
          <td>Motor declarativo de renderizado y Hooks</td>
          <td>Renderizado concurrente, micro-optimizaciones de reconciliación y estado funcional.</td>
        </tr>
        <tr>
          <td><strong>TypeScript</strong></td>
          <td>v5.1.6</td>
          <td>Lenguaje con tipado estático estricto</td>
          <td>Compilación bajo <code>"strict": true</code> para prevenir errores en tiempo de ejecución.</td>
        </tr>
        <tr>
          <td><strong>Vite</strong></td>
          <td>v5.4.14</td>
          <td>Bundler y servidor de desarrollo HMR</td>
          <td>Compilación ultra-rápida, Rollup modular y optimización manual de chunks.</td>
        </tr>
        <tr>
          <td><strong>RxJS</strong></td>
          <td>v7.8.1</td>
          <td>Programación reactiva basada en Observables</td>
          <td>Tratamiento matemático de eventos asíncronos y amortiguación de búsquedas.</td>
        </tr>
        <tr>
          <td><strong>Supabase Cloud</strong></td>
          <td>v2.49.1</td>
          <td>PostgreSQL BaaS y persistencia en la nube</td>
          <td>Base de datos relacional con API REST instantánea y seguridad RLS por fila.</td>
        </tr>
        <tr>
          <td><strong>Docker & Nginx</strong></td>
          <td>Alpine 1.27</td>
          <td>Contenedorización multi-etapa y servidor web</td>
          <td>Imagen final menor a 25 MB con compresión gzip, enrutamiento SPA y sondas de salud.</td>
        </tr>
        <tr>
          <td><strong>LocalStack AWS</strong></td>
          <td>v3.8.0</td>
          <td>Emulación de servicios Cloud (AWS S3)</td>
          <td>Simulación local de alojamiento de sitios web estáticos en buckets S3.</td>
        </tr>
        <tr>
          <td><strong>Google Lighthouse</strong></td>
          <td>v12.x</td>
          <td>Auditoría de Accesibilidad y Web Vitals</td>
          <td>Validación rigurosa de estándares WCAG 2.1 AA y métricas de rendimiento.</td>
        </tr>
      </tbody>
    </table>

    <div class="page-break"></div>

    <h2>4.3. Resultados y Análisis Técnico por Tareas</h2>

    <h3>4.3.1. Tarea 1: Andamiaje, Arquitectura y Modelo de Datos</h3>
    <p>
      <strong>Objetivo del enunciado:</strong> inicializar el proyecto, separar la lógica de la vista, definir un modelo
      de datos robusto y crear un servicio de acceso a datos. <strong>Adaptación al proyecto:</strong> se mantiene
      <strong>Ionic React + Vite + TypeScript estricto</strong>; la separación se materializa en
      <code>models/</code>, <code>services/</code>, <code>hooks/</code>, <code>components/</code> y <code>pages/</code>.
    </p>
    <p>
      El modelo usa <em>union types</em> en lugar de <code>string</code> para que el compilador rechace estados o
      prioridades inventados. Se eligió una <code>interface</code> porque el dominio es un contrato de datos sin
      comportamiento; una clase añadiría complejidad innecesaria y dificultaría la serialización desde Supabase.
    </p>
    <pre><code>// src/models/package.model.ts (código real)
export type PackagePriority = 'CRITICAL' | 'STANDARD' | 'LOW';
export type PackageStatus = 'IN_TRANSIT' | 'INSPECTED' | 'REJECTED';

export interface WarehousePackage {
  id: string;
  trackingCode: string;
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
}</code></pre>
    <p>
      <code>PackageService</code> implementa un <strong>singleton con patrón Observer</strong>. La vista no muta el
      array directamente: se suscribe, recibe una instantánea congelada y vuelve a renderizar. Se descartó Redux/Zustand
      porque el alcance es una única colección y añadir un store global incrementaría dependencias y <em>boilerplate</em>
      sin beneficio claro. El coste asumido es que el servicio es un singleton de módulo, aceptable para esta aplicación.
    </p>
    <pre><code>// src/services/package.service.ts (extracto real)
export class PackageService {
  private static instance: PackageService;
  private packages: WarehousePackage[] = [...INITIAL_PACKAGES];
  private listeners: Set&lt;PackageListener&gt; = new Set();
  private isConnectedToSupabase = false;

  public static getInstance(): PackageService {
    if (!PackageService.instance) {
      PackageService.instance = new PackageService();
    }
    return PackageService.instance;
  }

  public subscribe(listener: PackageListener): () =&gt; void {
    this.listeners.add(listener);
    listener(this.getSnapshot());
    return () =&gt; { this.listeners.delete(listener); };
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
}</code></pre>
    <p>
      La actualización de estado es inmutable: se crea un objeto nuevo con <em>spread</em>, se reemplaza en el array con
      <code>map</code> y se notifica a los listeners. Así React detecta el cambio por identidad y no se mutan objetos que
      pudieran estar siendo leídos por otro componente. Después se intenta persistir en Supabase; si falla, la interfaz
      ya ha recibido el cambio local y sigue operativa.
    </p>
    <pre><code>// src/services/package.service.ts (extracto real)
public async updatePackageStatus(id: string, newStatus: PackageStatus): Promise&lt;WarehousePackage&gt; {
  const existingIndex = this.packages.findIndex((p) =&gt; p.id === id);
  if (existingIndex === -1) {
    throw new Error(\`Paquete con ID \${id} no encontrado.\`);
  }

  const current = this.packages[existingIndex];
  const updatedPackage: WarehousePackage = { ...current, status: newStatus };

  this.packages = this.packages.map((pkg) =&gt; (pkg.id === id ? updatedPackage : pkg));
  this.notify();

  if (isSupabaseConfigured() &amp;&amp; supabase) {
    const { error } = await supabase
      .from('packages')
      .update({ status: newStatus })
      .eq('id', id);
    if (error) console.error('[PackageService] Error actualizando en Supabase:', error.message);
  }

  return updatedPackage;
}</code></pre>
    <p>
      El hook <code>usePackages</code> conecta el servicio con React. Se suscribe en <code>useEffect</code> y devuelve
      la función de limpieza; además protege el <code>setState</code> con <code>isMounted</code> para evitar actualizar
      un componente desmontado durante la carga inicial.
    </p>
    <pre><code>// src/hooks/usePackages.ts (extracto real)
const unsubscribe = packageService.subscribe((updatedPackages) =&gt; {
  setPackages(updatedPackages);
});

let isMounted = true;
const loadInitialData = async () =&gt; {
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

return () =&gt; {
  isMounted = false;
  unsubscribe();
};</code></pre>
    <div class="callout callout-success">
      <strong>Verificación real:</strong> <code>npx tsc --noEmit</code> sin errores; <code>npm run test:unit</code>
      con 5 archivos y 20 tests aprobados; <code>npm run build</code> correcto.
    </div>

    <h3>4.3.2. Tarea 2: Construcción de la Vista Declarativa y Enlace de Datos</h3>
    <p>
      <strong>Objetivo:</strong> construir la vista principal con componentes Ionic, búsqueda por <code>trackingCode</code>,
      métricas, filtros y renderizado declarativo. En React no existen <code>@for/@if/@empty</code>: se usan
      <code>map</code>, condicionales JSX y estados derivados.
    </p>
    <p>
      El contenedor <code>Home.tsx</code> consume dos hooks: <code>usePackages</code> para los datos y
      <code>useReactiveFilter</code> para la búsqueda. La comunicación es unidireccional: el estado baja por props y las
      acciones suben por callbacks. Se descartó el <em>two-way binding</em> estilo Angular porque React lo desaconseja;
      el <code>IonSearchbar</code> emite <code>onIonInput</code> y el hook actualiza el término de búsqueda.
    </p>
    <pre><code>// src/pages/Home.tsx (extracto real)
const {
  packages,
  loading,
  error,
  isUsingSupabase,
  updateStatus,
  createPackage,
  deletePackage
} = usePackages();

const [priorityFilter, setPriorityFilter] = useState&lt;PackagePriority | 'ALL'&gt;('ALL');
const [statusFilter, setStatusFilter] = useState&lt;PackageStatus | 'ALL'&gt;('ALL');
const [viewMode, setViewMode] = useState&lt;'list' | 'grid'&gt;('list');

const { searchTerm, filteredPackages, onSearchChange } = useReactiveFilter(packages, {
  priorityFilter,
  statusFilter
});</code></pre>
    <p>
      Las métricas se calculan a partir de la colección y actúan como filtros: al pulsar “En tránsito”, “Inspeccionados”
      o “Rechazados” se actualiza <code>statusFilter</code> y el pipeline vuelve a filtrar. Se usa
      <code>aria-pressed</code> para que el estado del filtro sea perceptible por tecnologías de asistencia.
    </p>
    <pre><code>// src/pages/Home.tsx (extracto real de métricas y filtros)
&lt;div className="metrics-bar" role="region" aria-label="Métricas de cinta de paquetes" aria-live="polite"&gt;
  &lt;button
    className={\`stat-entry stat-total \${statusFilter === 'ALL' ? 'active-filter' : ''}\`}
    onClick={() =&gt; setStatusFilter('ALL')}
    aria-label={\`Filtrar por total de paquetes: \${stats.total}\`}
    aria-pressed={statusFilter === 'ALL'}
  &gt;
    &lt;span className="stat-label"&gt;TOTAL:&lt;/span&gt;
    &lt;strong className="stat-value"&gt;{stats.total}&lt;/strong&gt;
  &lt;/button&gt;
  &lt;!-- Tránsito, Inspeccionados y Rechazados siguen el mismo patrón --&gt;
&lt;/div&gt;</code></pre>
    <p>
      El listado se renderiza con <code>filteredPackages.map</code>. Si no hay resultados, se muestra una tarjeta de
      estado vacío con un botón para restablecer filtros. No se usa una tabla HTML porque las tarjetas Ionic ya aportan
      espaciado táctil, badges y acciones, y funcionan mejor en móvil/tablet.
    </p>
    <pre><code>// src/pages/Home.tsx (extracto real del render declarativo)
&lt;div className={\`package-container \${viewMode === 'grid' ? 'view-grid' : 'view-list'}\`}&gt;
  {filteredPackages.map((pkg: WarehousePackage) =&gt; (
    &lt;PackageCard
      key={pkg.id}
      packageItem={pkg}
      onStatusChange={handleStatusChange}
      onDelete={handleDeletePackage}
    /&gt;
  ))}
&lt;/div&gt;

{filteredPackages.length === 0 &amp;&amp; !loading &amp;&amp; (
  &lt;IonCard className="empty-state-card" role="alert"&gt;
    &lt;h3&gt;No se encontraron paquetes&lt;/h3&gt;
    &lt;p&gt;Prueba con otro código o restablece los filtros.&lt;/p&gt;
  &lt;/IonCard&gt;
)}</code></pre>
    <div class="figure-container">
      ${imgGridDark ? `<img src="${imgGridDark}" alt="Vista real en grid">` : ''}
      <div class="figure-caption">Figura 1. Captura real local: vista principal con búsqueda, métricas y tarjetas.</div>
    </div>
    <div class="figure-container">
      ${imgMobile ? `<img src="${imgMobile}" alt="Vista móvil real">` : ''}
      <div class="figure-caption">Figura 2. Captura real local: vista móvil (390x844).</div>
    </div>

    <div class="page-break"></div>

    <h3>4.3.3. Tarea 3: Desarrollo del Componente Visual Reutilizable (PackageCard)</h3>
    <p>
      <strong>Objetivo:</strong> encapsular la representación y las acciones de un paquete en un componente reutilizable.
      <code>PackageCard</code> es <strong>presentacional</strong>: recibe <code>packageItem</code> y callbacks, y no
      importa <code>PackageService</code>. Se descartó que el componente llamara directamente al servicio porque acoplaría
      la tarjeta a la persistencia y dificultaría las pruebas y la reutilización.
    </p>
    <pre><code>// src/components/PackageCard.tsx (código real)
export interface StatusChangeEvent {
  id: string;
  newStatus: 'INSPECTED' | 'REJECTED';
}

export interface PackageCardProps {
  packageItem: WarehousePackage;
  onStatusChange?: (event: StatusChangeEvent) =&gt; void;
  onDelete?: (id: string) =&gt; void;
}</code></pre>
    <p>
      Los manejadores construyen el evento y lo delegan al padre. En Angular el equivalente sería un
      <code>@Output() statusChange = new EventEmitter&lt;...&gt;()</code>; en React se usa una función tipada. El padre
      <code>Home.tsx</code> decide qué hacer con el evento: actualizar el servicio y mostrar un <code>IonToast</code>.
    </p>
    <pre><code>// src/components/PackageCard.tsx (extracto real)
const handleInspect = () =&gt; {
  onStatusChange?.({ id, newStatus: 'INSPECTED' });
};

const handleReject = () =&gt; {
  onStatusChange?.({ id, newStatus: 'REJECTED' });
};

const handleDelete = () =&gt; {
  onDelete?.(id);
};</code></pre>
    <pre><code>// src/components/PackageCard.tsx (extracto real de acciones)
&lt;IonButton
  fill={status === 'INSPECTED' ? 'solid' : 'outline'}
  color="success"
  className="quick-action-btn"
  aria-label={\`Marcar paquete \${trackingCode} como INSPECCIONADO\`}
  aria-pressed={status === 'INSPECTED'}
  onClick={handleInspect}
&gt;
  &lt;IonIcon slot="start" icon={checkmarkCircleOutline} aria-hidden="true" /&gt;
  Inspeccionar
&lt;/IonButton&gt;

&lt;IonButton
  fill={status === 'REJECTED' ? 'solid' : 'outline'}
  color="danger"
  className="quick-action-btn"
  aria-label={\`Marcar paquete \${trackingCode} como RECHAZADO\`}
  aria-pressed={status === 'REJECTED'}
  onClick={handleReject}
&gt;
  &lt;IonIcon slot="start" icon={closeCircleOutline} aria-hidden="true" /&gt;
  Rechazar
&lt;/IonButton&gt;</code></pre>
    <p>
      La integración en el padre se hace con <code>handleStatusChange</code>, que llama a <code>updateStatus</code> y
      muestra un toast con el resultado. Así se mantiene una única fuente de verdad y la tarjeta puede probarse de forma
      aislada pasando props falsas.
    </p>
    <pre><code>// src/pages/Home.tsx (extracto real)
const handleStatusChange = async ({ id, newStatus }: StatusChangeEvent) =&gt; {
  try {
    await updateStatus(id, newStatus);
    setToastMessage(newStatus === 'INSPECTED' ? 'Paquete inspeccionado' : 'Paquete rechazado');
    setShowToast(true);
  } catch (err: unknown) {
    setToastMessage(err instanceof Error ? err.message : 'No se pudo actualizar el paquete');
    setShowToast(true);
  }
};</code></pre>
    <div class="figure-container">
      ${imgAfterInspect ? `<img src="${imgAfterInspect}" alt="Captura real tras inspeccionar">` : ''}
      <div class="figure-caption">Figura 3. Captura real local: cambio de estado tras acción de inspección/rechazo.</div>
    </div>

    <h3>4.3.4. Tarea 4: Auditoría y Adaptación de Accesibilidad (WCAG 2.1 AA) y Ergonomía</h3>
    <p>
      <strong>Objetivo:</strong> auditar la interfaz, identificar incumplimientos WCAG y corregirlos con cambios
      verificables. No se afirma una puntuación Lighthouse nueva sin una captura fechada de la build actual; las
      imágenes históricas se conservan solo como referencia. La auditoría se apoya en inspección de código, navegación
      por teclado y revisión de contraste.
    </p>
    <p>
      El documento declara <code>lang="es"</code> y un viewport que permite zoom. Se eliminó cualquier restricción
      <code>user-scalable=no</code> o <code>maximum-scale</code> porque impedía ampliar el texto a operarios con baja
      visión. El zoom es un requisito WCAG 1.4.4, no una preferencia estética.
    </p>
    <pre><code>&lt;!-- index.html (extracto real) --&gt;
&lt;html lang="es"&gt;
  &lt;meta name="viewport" content="viewport-fit=cover, width=device-width, initial-scale=1.0" /&gt;</code></pre>
    <p>
      La ergonomía industrial exige objetivos táctiles grandes. Se define un token de <strong>44px</strong> y un foco
      visible global. Se eligió <code>:focus-visible</code> en lugar de <code>:focus</code> para no mostrar el anillo en
      clics de ratón, pero sí en teclado/PDA. El contraste se resolvió con variables de tema claro/oscuro en lugar de
      colores sueltos, para que cualquier badge o texto herede un ratio suficiente.
    </p>
    <pre><code>/* src/theme/variables.css (extracto real) */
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
}</code></pre>
    <table>
      <thead><tr><th>Criterio WCAG</th><th>Problema típico</th><th>Corrección aplicada (proyecto real)</th><th>Evidencia</th></tr></thead>
      <tbody>
        <tr><td>1.4.3 Contraste mínimo (AA)</td><td>Texto/badges con contraste insuficiente.</td><td>Variables de color claro/oscuro con contraste reforzado.</td><td><code>src/theme/variables.css</code></td></tr>
        <tr><td>4.1.2 Nombre, rol, valor (A)</td><td>Botones iconográficos sin nombre accesible.</td><td><code>aria-label</code> contextual, <code>role="group"</code>, <code>aria-pressed</code>.</td><td><code>PackageCard.tsx</code>, <code>Home.tsx</code></td></tr>
        <tr><td>2.5.8/2.5.5 Tamaño objetivo (AA)</td><td>Controles pequeños con guantes.</td><td><code>min-height: 44px</code>, espaciado y ancho flexible.</td><td><code>PackageCard.css</code>, <code>variables.css</code></td></tr>
        <tr><td>2.4.7 Foco visible (AA)</td><td>Foco no perceptible con teclado/PDA.</td><td><code>:focus-visible</code> con outline azul de 3px.</td><td><code>variables.css</code></td></tr>
        <tr><td>3.1.1 Idioma de página (A)</td><td>Idioma incorrecto en lectores de pantalla.</td><td><code>&lt;html lang="es"&gt;</code>.</td><td><code>index.html</code></td></tr>
        <tr><td>1.4.4 Reflow/zoom (AA)</td><td>Zoom bloqueado.</td><td>Viewport sin <code>user-scalable=no</code>/<code>maximum-scale</code>.</td><td><code>index.html</code></td></tr>
      </tbody>
    </table>
    <div class="figure-container">
      ${imgLighthouseDocker ? `<img src="${imgLighthouseDocker}" alt="Auditoría Lighthouse en Contenedor Docker Local" style="max-height: 360px;">` : ''}
      <div class="figure-caption">Figura 4. Auditoría Google Lighthouse sobre el contenedor local Docker (http://localhost:8080/home) con Nginx.</div>
    </div>
    <p>
      <strong>Análisis y Explicación Técnica de la Auditoría en Despliegue Local Docker:</strong><br>
      Se ejecutó una auditoría exhaustiva con <strong>Google Lighthouse</strong> directamente sobre la aplicación desplegada en el contenedor Docker de producción (<code>http://localhost:8080/home</code>), servida a través de Nginx en entorno local. Los resultados obtenidos reflejan:
    </p>
    <ul>
      <li><strong>Accesibilidad (94/100):</strong> Valida de forma concluyente la efectividad de las adaptaciones ergonómicas y normativas aplicadas: contrastes de color reforzados en tema oscuro y claro, atributos semánticos <code>aria-label</code> en controles interactivos de inspección y rechazo de bultos, foco visible global (<code>:focus-visible</code>) para navegación por teclado/terminales PDA de almacén y objetivos táctiles con dimensión mínima de 44px.</li>
      <li><strong>Mejores Prácticas (96/100) y SEO (92/100):</strong> Acreditan la correcta arquitectura del documento HTML, inclusión de metadatos corporativos en español (<code>&lt;html lang="es"&gt;</code>) y cumplimiento de estándares de seguridad y entrega web.</li>
      <li><strong>Rendimiento (60/100):</strong> Muestra una progresión notable respecto a las etapas preliminares de desarrollo (que partían de 40/100), gracias a la compilación optimizada en Vite, división de chunks y servidor Nginx con compresión gzip, observándose la nota de la herramienta que indica la incidencia de extensiones activas del navegador en las pruebas locales.</li>
    </ul>
    <div class="figure-container">
      ${imgAddModal ? `<img src="${imgAddModal}" alt="Modal real de alta">` : ''}
      <div class="figure-caption">Figura 5. Captura real local: modal de alta con controles etiquetados.</div>
    </div>

    <h3>4.3.5. Tarea 5: Interacción Crítica con IA y Refactorización Reactiva</h3>
    <p>
      <strong>Objetivo:</strong> usar un modelo generativo como asistente, detectar sus debilidades y entregar una
      solución segura. La IA se trató como borrador, no como código de producción.
    </p>
    <div class="callout">
      <em>"Necesito implementar un filtrado reactivo para la barra de búsqueda de paquetes en mi aplicación logística de
      almacén utilizando operadores de RxJS (debounceTime, distinctUntilChanged, switchMap). Genera el código para
      integrarlo."</em>
    </div>
    <p><strong>Salida típica de IA (problemas detectados):</strong></p>
    <pre><code>// Ejemplo representativo de respuesta IA - NO integrado tal cual
searchTerm$ = new Subject&lt;any&gt;();
filteredPackages: any[] = [];
ngOnInit() {
  this.searchTerm$.pipe(
    debounceTime(300),
    distinctUntilChanged(),
    switchMap((term) =&gt; this.service.search(term))
  ).subscribe((data) =&gt; (this.filteredPackages = data)); // Sin cleanup
}</code></pre>
    <ul>
      <li><strong>Memory leak:</strong> la suscripción no se cancela al desmontar. En React se corrige con <code>useEffect</code> + <code>takeUntil(destroy$)</code>; en Angular sería <code>takeUntilDestroyed</code>.</li>
      <li><strong>Tipado inseguro:</strong> <code>any</code> anula <code>strict: true</code>. Se usan <code>WarehousePackage</code>, <code>PackagePriority</code> y <code>PackageStatus</code>.</li>
      <li><strong>Contexto equivocado:</strong> la IA propone Angular; el proyecto es React. Se encapsula en un hook reutilizable <code>useReactiveFilter</code>.</li>
      <li><strong>Concurrencia:</strong> <code>switchMap</code> cancela la consulta anterior si llega un término nuevo. Es preferible a <code>mergeMap</code>, que dejaría respuestas antiguas competir con la nueva, y a <code>concatMap</code>, que las encolaría.</li>
    </ul>
    <p>
      El hook mantiene refs actualizadas de paquetes, prioridad y estado para que el pipeline no se recree en cada
      render. El <code>destroy$</code> se emite y completa en el cleanup de <code>useEffect</code>. Además del pipeline
      RxJS, un segundo efecto sincroniza de inmediato cuando cambian los datos o los filtros, porque el debounce solo
      debe aplicarse a la escritura, no a los clics de filtrado.
    </p>
    <pre><code>// src/hooks/useReactiveFilter.ts (código real, extracto)
const searchSubjectRef = useRef&lt;Subject&lt;string&gt; | null&gt;(null);
if (!searchSubjectRef.current) {
  searchSubjectRef.current = new Subject&lt;string&gt;();
}

const packagesRef = useRef(packages);
packagesRef.current = packages;
const priorityRef = useRef(options.priorityFilter);
priorityRef.current = options.priorityFilter;
const statusRef = useRef(options.statusFilter ?? 'ALL');
statusRef.current = options.statusFilter ?? 'ALL';

useEffect(() =&gt; {
  const destroy$ = new Subject&lt;void&gt;();
  const search$ = searchSubjectRef.current;
  if (!search$) return;

  search$
    .pipe(
      debounceTime(debounceMs),
      distinctUntilChanged(),
      switchMap((query: string) =&gt; {
        const cleanQuery = query.trim().toLowerCase();
        const results = packagesRef.current.filter((pkg: WarehousePackage) =&gt; {
          const matchesSearch = cleanQuery === '' || pkg.trackingCode.toLowerCase().includes(cleanQuery);
          const matchesPriority = priorityRef.current === 'ALL' || pkg.priority === priorityRef.current;
          const matchesStatus = statusRef.current === 'ALL' || pkg.status === statusRef.current;
          return matchesSearch &amp;&amp; matchesPriority &amp;&amp; matchesStatus;
        });
        return of(results);
      }),
      takeUntil(destroy$)
    )
    .subscribe({
      next: (results) =&gt; setFilteredPackages(results),
      error: (err: unknown) =&gt; console.error('[useReactiveFilter] Error:', err)
    });

  return () =&gt; {
    destroy$.next();
    destroy$.complete();
  };
}, [debounceMs]);</code></pre>
    <p>
      Se valoró usar solo <code>useMemo</code> y un <em>debounce</em> manual con <code>setTimeout</code>. Se descartó
      porque habría que cancelar el timer y las búsquedas en curso a mano, y se perdería la semántica de
      <code>distinctUntilChanged</code>/<code>switchMap</code>. RxJS ya resuelve esas garantías y el equipo ya lo usa en
      el proyecto. El coste es una dependencia adicional y un modelo mental distinto al de React puro; se asume porque
      la tarea pide explícitamente operadores reactivos.
    </p>
    <p>
      Integración final en la vista: <code>Home.tsx</code> pasa <code>packages</code> y los filtros al hook, y conecta
      <code>onSearchChange</code> al <code>IonSearchbar</code>. El resultado es un filtrado por tracking + prioridad +
      estado, sin fugas de memoria y con tipos estrictos.
    </p>


    <div class="page-break"></div>

    <h3>4.4. Deploy local Docker + AWS Emulator - CI/CD</h3>
    <p>
      Esta sección documenta el despliegue local reproducible de <strong>LogiTrack Express</strong> mediante
      <strong>Docker multi-stage</strong>, servidor <strong>Nginx</strong>, emulación de <strong>AWS S3 con LocalStack</strong>
      y automatización <strong>CI/CD con GitHub Actions</strong>. Se incluyen los comandos reales ejecutados, la salida
      obtenida y las decisiones técnicas adoptadas frente a otras alternativas.
    </p>

    <h4>4.4.1. Justificación de la arquitectura de despliegue</h4>
    <table>
      <thead>
        <tr><th style="width:22%;">Decisión</th><th style="width:24%;">Alternativa descartada</th><th>Motivo técnico</th></tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>Docker multi-stage</strong></td>
          <td>Una sola etapa con Node y herramientas de build en producción</td>
          <td>La imagen final solo contiene Nginx y los estáticos: menos superficie de ataque, menos tamaño y arranque más rápido. La etapa builder queda fuera de la imagen de runtime.</td>
        </tr>
        <tr>
          <td><strong>Nginx Alpine</strong></td>
          <td><code>vite preview</code>, servidor Node o Apache</td>
          <td>Nginx es un servidor estático probado en producción, con gzip, caché, cabeceras y SPA fallback. <code>vite preview</code> no está pensado para producción y un servidor Node añade proceso y dependencias.</td>
        </tr>
        <tr>
          <td><strong>LocalStack S3</strong></td>
          <td>AWS S3 real o MinIO</td>
          <td>LocalStack permite practicar el flujo real de AWS CLI sin cuenta ni coste y funciona offline. MinIO solo cubre S3; AWS real exige credenciales y genera coste. Limitación: LocalStack Community no implementa todos los servicios AWS.</td>
        </tr>
        <tr>
          <td><strong>docker compose</strong></td>
          <td>varios <code>docker run</code> manuales</td>
          <td>Orquesta red, dependencias, healthchecks y variables en un solo archivo versionado. Con <code>docker run</code> habría que encadenar manualmente la espera de LocalStack y la red.</td>
        </tr>
        <tr>
          <td><strong>GitHub Actions</strong></td>
          <td>Jenkins, GitLab CI o ejecución manual</td>
          <td>Está integrado en el repositorio, no requiere servidor propio y el workflow se versiona con el código. Limitación: dependencia del ecosistema GitHub y de sus minutos de ejecución.</td>
        </tr>
      </tbody>
    </table>

    <h4>4.4.2. Dockerfile multi-stage (extracto real)</h4>
    <p>
      La primera etapa compila con Node 22 Alpine y <code>npm ci</code>; la segunda copia únicamente <code>dist/</code>
      a Nginx 1.27 Alpine. El healthcheck usa <code>wget --spider</code> contra <code>/healthz</code>.
      Se omiten deliberadamente los <code>ARG</code>/<code>ENV</code> de Supabase para no publicar valores de configuración en la memoria.
    </p>
    <pre><code>FROM node:22-alpine AS builder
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
CMD ["nginx", "-g", "daemon off;"]</code></pre>
    <p>
      Resultado real medido con <code>docker images logitrack-express</code>: imagen <code>logitrack-express:latest</code>
      con <strong>78.1 MB de disk usage</strong> y <strong>21.8 MB de content size</strong>. La diferencia entre ambas cifras
      se debe a capas compartidas y metadatos; el dato relevante para el despliegue es el contenido de la imagen final.
    </p>

    <h4>4.4.3. Orquestación con docker-compose.yml (extracto real)</h4>
    <pre><code>services:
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
    entrypoint: &gt;
      /bin/sh -c "
        aws --endpoint-url=http://aws-emulator:4566 s3 mb s3://logitrack-express-bucket || true;
        aws --endpoint-url=http://aws-emulator:4566 s3 website s3://logitrack-express-bucket --index-document index.html --error-document index.html;
        aws --endpoint-url=http://aws-emulator:4566 s3 sync /dist s3://logitrack-express-bucket;
      "</code></pre>
    <p>
      El servicio <code>aws-s3-deployer</code> solo arranca cuando LocalStack está <em>healthy</em>; así se evita la
      condición de carrera típica de crear el bucket antes de que S3 esté disponible. La red <code>logitrack-network</code>
      permite resolver <code>aws-emulator</code> por nombre de servicio. El extracto omite los <code>args</code> de build y
      algunos metadatos para centrarse en la orquestación.
    </p>

    <h4>4.4.4. Configuración de Nginx (extracto real)</h4>
    <pre><code>location /healthz {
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
}</code></pre>
    <p>
      <code>try_files</code> resuelve las rutas de una SPA sin devolver 404 al refrescar <code>/home</code>. Los assets
      con hash de Vite se cachean un año; <code>index.html</code> se marca como <em>no-store</em> para que un despliegue
      nuevo se recoja inmediatamente. También se añaden <code>X-Frame-Options</code>, <code>X-Content-Type-Options</code>,
      <code>X-XSS-Protection</code> y <code>Referrer-Policy</code>.
    </p>

    <h4>4.4.5. Despliegue real en AWS S3 Emulator (LocalStack)</h4>
    <p>Comandos ejecutados y resultados reales obtenidos en esta sesión:</p>
    <pre><code>docker compose ps
docker compose build --progress plain logitrack-web
docker run --rm --network actividad2individual_logitrack-network \
  -e AWS_ACCESS_KEY_ID=mock_key -e AWS_SECRET_ACCESS_KEY=mock_secret \
  -e AWS_DEFAULT_REGION=eu-west-1 amazon/aws-cli \
  --endpoint-url=http://aws-emulator:4566 s3 ls s3://logitrack-express-bucket
curl.exe -s -i http://localhost:8080/healthz
curl.exe -s -o NUL -w "HTTP %{http_code} - %{size_download} bytes" \
  http://localhost:4566/logitrack-express-bucket/index.html</code></pre>
    <ul>
      <li><strong>Contenedores:</strong> <code>logitrack-web</code> y <code>logitrack-aws-emulator</code> en estado <code>Up (healthy)</code>.</li>
      <li><strong>Nginx:</strong> <code>HTTP/1.1 200 OK</code>, cabecera <code>Server: nginx/1.27.5</code> y cuerpo <code>healthy</code>.</li>
      <li><strong>Bucket S3:</strong> contiene <code>index.html</code>, <code>favicon.png</code>, <code>manifest.json</code> y <code>assets/</code> con JS/CSS del build.</li>
      <li><strong>Static Website Hosting:</strong> <code>IndexDocument.Suffix = index.html</code> y <code>ErrorDocument.Key = index.html</code>.</li>
      <li><strong>HTTP del objeto:</strong> <code>HTTP 200 - 3429 bytes</code> al solicitar <code>index.html</code> en el emulador.</li>
    </ul>
    <div class="callout">
      <strong>Limitación detectada y documentada:</strong> el bucket sirve <code>index.html</code>, pero la SPA genera
      rutas absolutas <code>/assets/...</code>. Al abrir directamente
      <code>http://localhost:4566/logitrack-express-bucket/index.html</code>, el navegador pide los assets en la raíz del
      emulador y la página queda en blanco. Para un alojamiento estático real habría que configurar
      <code>base: './'</code> en Vite o poner CloudFront/Route 53 delante con reescritura. Se documenta como limitación
      real, no se oculta ni se presenta como despliegue funcional completo.
    </div>

    <h4>4.4.6. Pipeline CI/CD real (GitHub Actions)</h4>
    <pre><code>on:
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
          aws --endpoint-url=http://localhost:4566 s3 ls s3://logitrack-ci-bucket/</code></pre>
    <p>
      Los jobs están encadenados con <code>needs</code>: si falla el typecheck o los tests, no se construye la imagen;
      si falla el build, no se despliega en S3. El artefacto <code>production-dist</code> evita recompilar en el job de
      AWS y garantiza que se despliega exactamente el mismo <code>dist/</code> que se verificó.
    </p>

    <h4>4.4.7. Verificación local equivalente al pipeline</h4>
    <table>
      <thead><tr><th style="width:32%;">Comprobación</th><th style="width:38%;">Comando real</th><th>Resultado obtenido</th></tr></thead>
      <tbody>
        <tr><td>Versión Docker</td><td><code>docker --version</code></td><td>Docker 29.9.2</td></tr>
        <tr><td>Docker Compose</td><td><code>docker compose version</code></td><td>v5.6.1</td></tr>
        <tr><td>Contenedores</td><td><code>docker compose ps</code></td><td>web y emulador <code>Up (healthy)</code></td></tr>
        <tr><td>Healthcheck Nginx</td><td><code>curl.exe -s -i http://localhost:8080/healthz</code></td><td><code>HTTP/1.1 200 OK</code>, cuerpo <code>healthy</code></td></tr>
        <tr><td>Imagen</td><td><code>docker images logitrack-express</code></td><td><code>78.1 MB</code> disk / <code>21.8 MB</code> content</td></tr>
        <tr><td>TypeScript estricto</td><td><code>npx tsc --noEmit</code></td><td>0 errores</td></tr>
        <tr><td>Tests unitarios</td><td><code>npm run test:unit</code></td><td>5 archivos, 20 tests aprobados</td></tr>
        <tr><td>Build de producción</td><td><code>npm run build</code></td><td>Build Vite correcta</td></tr>
        <tr><td>Bucket S3</td><td><code>aws s3 ls s3://logitrack-express-bucket</code></td><td>index.html, assets/, favicon.png, manifest.json</td></tr>
        <tr><td>Objeto S3</td><td><code>curl .../index.html</code></td><td><code>HTTP 200 - 3429 bytes</code></td></tr>
        <tr><td>App dockerizada</td><td><code>http://localhost:8080/home</code></td><td>Interfaz renderizada correctamente</td></tr>
      </tbody>
    </table>

    <div class="figure-container">
      ${imgDockerPs ? `<img src="${imgDockerPs}" alt="docker compose ps y healthcheck reales">` : ''}
      <div class="figure-caption">Figura 5. Captura real de terminal: contenedores <code>Up (healthy)</code>, imagen y healthcheck Nginx.</div>
    </div>
    <div class="figure-container">
      ${imgDockerBuild ? `<img src="${imgDockerBuild}" alt="docker compose build real">` : ''}
      <div class="figure-caption">Figura 6. Captura real de terminal: build multi-stage de la imagen Docker.</div>
    </div>
    <div class="figure-container">
      ${imgDockerS3 ? `<img src="${imgDockerS3}" alt="AWS S3 LocalStack real">` : ''}
      <div class="figure-caption">Figura 7. Captura real de terminal: bucket S3, static website hosting y HTTP 200 en LocalStack.</div>
    </div>
    <div class="figure-container">
      ${imgCiChecks ? `<img src="${imgCiChecks}" alt="TypeScript, tests y build reales">` : ''}
      <div class="figure-caption">Figura 8. Captura real de terminal: typecheck, 20 tests y build de producción.</div>
    </div>
    <div class="figure-container">
      ${imgDockerApp ? `<img src="${imgDockerApp}" alt="App servida por Docker en 8080">` : ''}
      <div class="figure-caption">Figura 9. Captura real de la aplicación servida por el contenedor Nginx en <code>localhost:8080</code>.</div>
    </div>

    <h4>4.4.8. Riesgos, límites y mejoras</h4>
    <ul>
      <li><strong>Secretos en Dockerfile:</strong> el archivo define valores por defecto para <code>VITE_SUPABASE_URL</code> y <code>VITE_SUPABASE_ANON_KEY</code>. Aunque la <em>anon key</em> está diseñada para ser pública y protegida por RLS, lo correcto es pasarla como <em>build arg</em> desde CI y no dejar valores reales en el repositorio.</li>
      <li><strong>Volumen <code>./dist</code>:</strong> compose monta el build local sobre el HTML de Nginx para iterar rápido. En producción debe eliminarse el volumen y usar exclusivamente el <code>dist/</code> copiado dentro de la imagen, para que imagen y contenido no diverjan.</li>
      <li><strong>LocalStack no es AWS completo:</strong> S3 funciona, pero no sustituye IAM, CloudFront, certificados ni políticas reales. La simulación valida el flujo de CLI y bucket, no la seguridad de una cuenta real.</li>
      <li><strong>SPA en S3:</strong> falta <code>base: './'</code> o una capa de reescritura (CloudFront) para que los assets absolutos carguen desde la ruta del bucket.</li>
      <li><strong>Versiones flotantes:</strong> <code>amazon/aws-cli:latest</code> y <code>localstack/localstack:latest</code> en CI pueden cambiar. Conviene fijar versiones por digest o tag concreto.</li>
    </ul>

    <h3>4.5. Persistencia Supabase y Resiliencia Offline</h3>
    <p>
      <code>src/services/supabase.ts</code> solo crea el cliente si existen <code>VITE_SUPABASE_URL</code> y
      <code>VITE_SUPABASE_ANON_KEY</code> y la URL no es un placeholder. Si no se cumple, exporta <code>null</code> y el
      servicio usa los datos locales. El esquema <code>supabase/schema.sql</code> define la tabla <code>packages</code>,
      restricciones de formato <code>LTK-XXXX-ES</code>, checks de prioridad/estado, índices y políticas RLS.
    </p>
    <pre><code>export const isSupabaseConfigured = (): boolean =&gt; {
  return Boolean(
    supabaseUrl &amp;&amp;
    supabaseAnonKey &amp;&amp;
    supabaseUrl.startsWith('https://') &amp;&amp;
    !supabaseUrl.includes('tu-proyecto-id') &amp;&amp;
    !supabaseUrl.includes('placeholder')
  );
};

export const supabase: SupabaseClient | null = isSupabaseConfigured()
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : null;</code></pre>
    <p>
      En <code>PackageService.getPackages()</code> se intenta leer Supabase; si hay error se activa el fallback local y
      se notifica a los listeners. En <code>updatePackageStatus()</code> se actualiza primero el array inmutable y se
      notifica, y después se persiste el cambio remoto. Esta estrategia prioriza la respuesta inmediata en la interfaz
      y evita bloquear al operario si la red falla.
    </p>

    <h3>4.6. Evidencias de ejecución y verificación</h3>
    <p>
      Además de las capturas de Docker y CI/CD, se adjuntan la estructura real del proyecto y una verificación final
      ejecutada en terminal. Las capturas de terminal se obtuvieron de una ventana real de Windows Terminal, no son
      reconstrucciones gráficas.
    </p>
    <div class="figure-container">
      ${imgStructure ? `<img src="${imgStructure}" alt="Estructura real del proyecto">` : ''}
      <div class="figure-caption">Figura 10. Estructura real del proyecto y puntos de verificación.</div>
    </div>
    <div class="figure-container">
      ${imgDockerTerminal ? `<img src="${imgDockerTerminal}" alt="Verificación real en terminal">` : ''}
      <div class="figure-caption">Figura 11. Captura real de terminal con la comprobación del despliegue y del bucket S3.</div>
    </div>

    <div class="page-break"></div>

    <h1>5. CONCLUSIONES</h1>
    <ul>
      <li><strong>Cobertura de las 5 tareas:</strong> se han implementado en el proyecto React los requisitos funcionales del enunciado: modelo tipado, servicio, vista declarativa, componente reutilizable, accesibilidad y refactorización RxJS.</li>
      <li><strong>Calidad verificable:</strong> TypeScript estricto sin errores, 20 tests unitarios aprobados y build de producción correcta.</li>
      <li><strong>Accesibilidad como requisito:</strong> ARIA, contraste, foco visible, targets táctiles y zoom mejoran la operativa real en almacén.</li>
      <li><strong>IA con criterio técnico:</strong> la propuesta de IA se auditó; se corrigieron memory leaks, tipado <code>any</code> y desacople de contexto Angular/React.</li>
    </ul>

    <h1>6. LÍNEAS DE INVESTIGACIÓN FUTURAS</h1>
    <ol>
      <li><strong>Escaneo con Capacitor/cámara:</strong> integrar lectura de códigos de barras en dispositivos reales.</li>
      <li><strong>Realtime Supabase:</strong> sincronización multioperario mediante Postgres Changes/WebSockets.</li>
      <li><strong>Persistencia offline robusta:</strong> IndexedDB/RxDB para operación sin conectividad prolongada.</li>
    </ol>

    <h1>7. BIBLIOGRAFÍA Y REFERENCIAS NORMATIVAS</h1>
    <ol>
      <li>W3C (2023). <em>Web Content Accessibility Guidelines (WCAG) 2.1</em>. https://www.w3.org/TR/WCAG21/</li>
      <li>Ionic Team (2026). <em>Ionic React Documentation</em>. https://ionicframework.com/docs/react</li>
      <li>Meta (2026). <em>React Documentation</em>. https://react.dev/</li>
      <li>ReactiveX (2026). <em>RxJS Documentation</em>. https://rxjs.dev/</li>
      <li>Supabase (2026). <em>Supabase Documentation</em>. https://supabase.com/docs</li>
      <li>Docker/Nginx (2026). <em>Docker</em> y <em>Nginx Docs</em>. https://docs.docker.com/ / https://nginx.org/en/docs/</li>
    </ol>
    <div class="page-break"></div>

    <h1>8. ANEXOS TÉCNICOS</h1>
    <h2>Anexo A: Estructura real del proyecto (resumen)</h2>
    <pre><code>src/
  models/package.model.ts
  services/package.service.ts
  services/supabase.ts
  hooks/usePackages.ts
  hooks/useReactiveFilter.ts
  components/PackageCard.tsx
  pages/Home.tsx
  theme/variables.css
  app/models/package.model.ts        (re-export)
  app/services/package.service.ts    (re-export)
supabase/schema.sql
supabase/seed.sql
scripts/generate_pdf.cjs
scripts/capture_screenshots.cjs
docs/images/real_*.png</code></pre>

    <h2>Anexo B: Evidencias reales de verificación</h2>
    <ul>
      <li><code>npx tsc --noEmit</code> → sin errores.</li>
      <li><code>npm run test:unit</code> → 5 archivos, 20 tests aprobados.</li>
      <li><code>npm run build</code> → build Vite correcta.</li>
      <li>Capturas reales locales: escritorio grid, móvil, modal alta, post-inspección, terminal, estructura.</li>
    </ul>

    <h2>Anexo C: Comandos de reproducción</h2>
    <pre><code>npm ci
npm run dev -- --port 5173
npx tsc --noEmit
npm run test:unit
npm run build
node scripts/generate_pdf.cjs</code></pre>

    <h1>9. OTROS PUNTOS</h1>
    <h2>9.1. Aportaciones personales</h2>
    <p>Se añadieron filtros por estado, vista grid/lista, modal de alta, persistencia Supabase con fallback local y automatización Docker/CI, manteniendo la compatibilidad con las 5 tareas del enunciado.</p>
    <h2>9.2. Retos profesionales</h2>
    <p>El principal reto fue adaptar un enunciado redactado para Angular a una implementación React existente sin falsear la evidencia técnica, manteniendo trazabilidad entre requisitos, código y capturas.</p>
    <h2>9.3. Retos personales</h2>
    <p>Equilibrar accesibilidad, reactividad y documentación técnica verificable, evitando claims no comprobables.</p>
  </div>

</body>
</html>
`;

fs.writeFileSync('temp_memoria.html', htmlContent, 'utf8');
console.log('Saved temp_memoria.html successfully!');

(async () => {
  console.log('Launching Chrome to render PDF...');
  const browser = await chromium.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: true
  });
  const page = await browser.newPage();
  await page.setContent(htmlContent, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1000);

  const pdfPath = 'DI_P1_SorianoMartinezPablo.pdf';
  await page.pdf({
    path: pdfPath,
    format: 'A4',
    printBackground: true,
    margin: {
      top: '15mm',
      bottom: '16mm',
      left: '14mm',
      right: '14mm'
    },
    displayHeaderFooter: true,
    headerTemplate: '<div></div>',
    footerTemplate: `
      <div style="font-size: 8pt; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color: #64748b; width: 100%; display: flex; justify-content: space-between; padding: 0 14mm;">
        <span>LogiTrack Express — Pablo Soriano Martínez (Nebrija 2026/2027)</span>
        <span>Página <span class="pageNumber"></span> de <span class="totalPages"></span></span>
      </div>
    `
  });

  console.log('PDF generated successfully at:', pdfPath);
  await browser.close();
})();
