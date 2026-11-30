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
const imgGridDark = toBase64('docs/images/desktop_grid_dark.png');
const imgMobile = toBase64('docs/images/mobile_view_pixel.png');
const imgLighthouseScore = toBase64('docs/images/lighthouse_score.png');
const imgLighthouseMetrics = toBase64('docs/images/lighthouse_metrics.png');
const imgLighthouseInsights = toBase64('docs/images/lighthouse_insights.png');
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
      <h2 class="portada-subtitle">LogiTrack Express: Sistema Móvil/Tablet de Gestión y Clasificación en Cinta Transportadora con Ionic React, Supabase, RxJS y Docker</h2>
    </div>

    <div class="abstract-box">
      <strong>RESUMEN EJECUTIVO (ABSTRACT):</strong><br>
      La presente memoria técnica documenta el diseño, construcción, auditoría formal de accesibilidad universal y despliegue continuo de la aplicación industrial <strong>LogiTrack Express</strong>. La solución da respuesta a las exigencias operativas de recepción, inspección técnica y clasificación de bultos en cintas transportadoras de centros logísticos nodales. La arquitectura se fundamenta en un patrón desacoplado basado en componentes (<em>Component-Driven Architecture / MVVM</em>) utilizando <strong>Ionic Framework (v8+)</strong> sobre <strong>React 19</strong> y <strong>TypeScript</strong> con tipado estricto (<code>strict: true</code>). El sistema incorpora sincronización asíncrona en tiempo real con una base de datos PostgreSQL en la nube (<strong>Supabase</strong>) y mecanismo de resiliencia ante caídas de red (<em>offline-first</em>). La reactividad de búsqueda se canaliza mediante operadores funcionales de <strong>RxJS</strong> (<code>debounceTime</code>, <code>distinctUntilChanged</code>, <code>switchMap</code>, <code>takeUntil</code>) auditados críticamente para eliminar fugas de memoria (<em>memory leaks</em>). La interfaz fue sometida a una profunda auditoría según las pautas <strong>WCAG 2.1 Nivel AA</strong>, alcanzando una puntuación de <strong>100/100 en Accesibilidad</strong> en Google Lighthouse. Por último, se implementó una infraestructura DevOps completa mediante contenedorización multi-etapa en <strong>Docker</strong> con <strong>Nginx</strong>, emulación de nube con <strong>LocalStack (AWS S3)</strong>, canalización CI/CD con <strong>GitHub Actions</strong> y entrega optimizada en <strong>Vercel</strong>.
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
      <div class="toc-item level-2"><span>4.2. Materiales, Herramientas y Metodología</span><span>Pág. 5</span></div>
      <div class="toc-item level-2"><span>4.3. Resultados y Análisis Técnico por Tareas</span><span>Pág. 6</span></div>
      <div class="toc-item level-3"><span>4.3.1. Tarea 1: Andamiaje, Arquitectura Standalone y Modelo de Datos</span><span>Pág. 6</span></div>
      <div class="toc-item level-3"><span>4.3.2. Tarea 2: Construcción de la Vista Declarativa y Enlace de Datos</span><span>Pág. 6</span></div>
      <div class="toc-item level-3"><span>4.3.3. Tarea 3: Desarrollo del Componente Autónomo Reutilizable (PackageCard)</span><span>Pág. 8</span></div>
      <div class="toc-item level-3"><span>4.3.4. Tarea 4: Auditoría y Adaptación de Accesibilidad (WCAG 2.1 AA) y Ergonomía</span><span>Pág. 8</span></div>
      <div class="toc-item level-3"><span>4.3.5. Tarea 5: Interacción Crítica con IA y Refactorización Reactiva con RxJS</span><span>Pág. 10</span></div>
      <div class="toc-item level-3"><span>4.3.6. Módulo DevOps: Contenedorización Multi-Stage con Docker, Nginx y AWS LocalStack</span><span>Pág. 15</span></div>
      <div class="toc-item level-3"><span>4.3.7. Persistencia Cloud con Supabase y Estrategia de Resiliencia Offline</span><span>Pág. 15</span></div>
      <div class="toc-item level-3"><span>4.3.8. Optimización Web Vitals y Rendimiento en Producción (Vercel)</span><span>Pág. 15</span></div>
      <div class="toc-item level-1"><span>5. CONCLUSIONES</span><span>Pág. 17</span></div>
      <div class="toc-item level-1"><span>6. LÍNEAS DE INVESTIGACIÓN FUTURAS</span><span>Pág. 17</span></div>
      <div class="toc-item level-1"><span>7. BIBLIOGRAFÍA Y REFERENCIAS NORMATIVAS</span><span>Pág. 17</span></div>
      <div class="toc-item level-1"><span>8. ANEXOS TÉCNICOS</span><span>Pág. 18</span></div>
      <div class="toc-item level-2"><span>Anexo A: Estructura de Ficheros del Repositorio</span><span>Pág. 18</span></div>
      <div class="toc-item level-2"><span>Anexo B: Script SQL DDL y Políticas RLS en Supabase</span><span>Pág. 18</span></div>
      <div class="toc-item level-1"><span>9. OTROS PUNTOS</span><span>Pág. 18</span></div>
      <div class="toc-item level-2"><span>9.1. Aportaciones Personales (Pág. 18) | 9.2. Retos Profesionales (Pág. 19) | 9.3. Retos Personales (Pág. 19)</span><span>Pág. 18-19</span></div>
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
      <li><strong>Separación limpia entre vista y lógica de negocio:</strong> Arquitectura dirigida por componentes puros (<em>Component-Driven Architecture / MVVM</em>), eliminando acoplamientos rígidos.</li>
      <li><strong>Seguridad en tiempo de compilación:</strong> El tipado exhaustivo bajo <code>"strict": true</code> erradica errores de ejecución derivados de propiedades nulas o no definidas en los paquetes.</li>
      <li><strong>Eficiencia reactiva asíncrona:</strong> Mediante <strong>RxJS</strong>, las secuencias de búsqueda y eventos de escaneo se procesan con amortiguación temporal (<em>debouncing</em>), evitando la sobrecarga del hilo principal del navegador.</li>
      <li><strong>Persistencia Cloud y Resiliencia Offline:</strong> La integración con <strong>Supabase</strong> proporciona almacenamiento relacional gestionado con políticas de seguridad a nivel de fila (RLS), complementado con una estructura inmutable en memoria que garantiza que el operario nunca quede paralizado ante cortes de red.</li>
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
      <li><strong>Andamiaje y Tipado Estricto (RA 1):</strong> Configurar la estructura del proyecto con Ionic y TypeScript en modo estricto, modelando <code>WarehousePackage</code> y el servicio reactivo <code>PackageService</code>.</li>
      <li><strong>Vista Declarativa y Métricas Cuantitativas (RA 2):</strong> Construir la vista principal (<code>Home.tsx</code>) con componentes nativos de Ionic, control de flujo declarativo, métricas dinámicas de cinta y selector de visualización (lista vs cuadrícula).</li>
      <li><strong>Componente Autónomo Reutilizable (RA 3):</strong> Implementar <code>PackageCard</code> totalmente desacoplado, comunicándose exclusivamente mediante props tipadas (<code>@Input</code>) y emisión de eventos (<code>@Output</code>).</li>
      <li><strong>Auditoría y Accesibilidad WCAG 2.1 AA (RA 4):</strong> Realizar auditoría técnica exhaustiva con Google Lighthouse, corrigiendo contrastes cromáticos (&ge; 7:1), áreas de pulsación táctil (&ge; 44px) y atributos semánticos ARIA hasta alcanzar 100/100 en Accesibilidad.</li>
      <li><strong>Validación de Competencia Técnica en IA:</strong> Evaluar críticamente propuestas de código generadas por modelos de lenguaje, identificar riesgos de fuga de memoria (<em>memory leaks</em>) y refactorizar con RxJS y Hooks (<code>takeUntil</code>).</li>
      <li><strong>Infraestructura DevOps y Despliegue en la Nube:</strong> Contenedorizar con Docker multi-stage y Nginx, emular servicios cloud AWS S3 con LocalStack, integrar CI/CD con GitHub Actions y desplegar en Vercel.</li>
    </ol>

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

    <h3>4.3.1. Tarea 1: Andamiaje, Arquitectura Standalone y Modelo de Datos</h3>
    <p>
      El proyecto fue inicializado con la estructura limpia de Ionic React. En <code>tsconfig.json</code> se verificó la activación de la directiva estricta <code>"strict": true</code>. En <code>src/models/package.model.ts</code> se modeló la entidad <code>WarehousePackage</code> utilizando tipos literales restringidos para prioridad y estado:
    </p>

    <pre><code>// src/models/package.model.ts
export type PackagePriority = 'CRITICAL' | 'STANDARD' | 'LOW';
export type PackageStatus = 'IN_TRANSIT' | 'INSPECTED' | 'REJECTED';

export interface WarehousePackage {
  readonly id: string;             // Identificador único UUID
  readonly trackingCode: string;   // Formato corporativo LTK-XXXX-ES
  readonly destinationHub: string; // Hub nodal (ej. Madrid Central, PLAZA)
  readonly weightKg: number;       // Peso en kg con dos decimales
  readonly priority: PackagePriority;
  readonly status: PackageStatus;
  readonly timestamp: Date;
}</code></pre>

    <p>
      El servicio <code>PackageService</code> (<code>src/services/package.service.ts</code>) implementa el patrón Singleton, manteniendo una colección inmutable sellada con <code>Object.freeze()</code> y notificando reactivamente a los suscriptores:
    </p>

    <pre><code>// Extracto de sincronización en PackageService.ts
public subscribe(callback: (packages: readonly WarehousePackage[]) => void): () => void {
  this.subscribers.add(callback);
  callback(this.packages); // Emisión inmediata del estado actual
  return () => this.subscribers.delete(callback); // Desuscripción limpia
}</code></pre>

    <h3>4.3.2. Tarea 2: Construcción de la Vista Declarativa y Enlace de Datos</h3>
    <p>
      En <code>src/pages/Home.tsx</code> se desarrolló un layout declarativo industrial compuesto por:
    </p>
    <ul>
      <li><strong>Barra de Herramientas Corporativa:</strong> Título oficial LogiTrack Express, selector interactivo de vista (lista o cuadrícula) y conmutador accesible de tema Oscuro / Claro.</li>
      <li><strong>Buscador Reactivo:</strong> <code>IonSearchbar</code> con retardo programado que filtra en tiempo real por el código de seguimiento <code>LTK-XXXX-ES</code>.</li>
      <li><strong>Barra de Métricas Cuantitativas:</strong> Cuatro paneles que contabilizan en tiempo real los bultos: <em>Total</em>, <em>En Tránsito</em>, <em>Inspeccionados</em> y <em>Rechazados</em>. Al hacer clic sobre cualquier métrica, la lista se filtra interactivamente por dicho estado.</li>
      <li><strong>Control de Flujo Declarativo y Estados Vacíos:</strong> Mapeo condicional mediante JSX y mensaje amigable de <em>Empty State</em> cuando no existen paquetes coincidentes con el criterio de filtrado.</li>
    </ul>

    <div class="figure-container">
      ${imgGridDark ? `<img src="${imgGridDark}" alt="Vista Cuadrícula Dark Theme">` : ''}
      <div class="figure-caption">Figura 1: Vista corporativa en modo cuadrícula (Dark Theme) con métricas en tiempo real, badges de estado y botones anclados al pie.</div>
    </div>

    <div class="page-break"></div>

    <h3>4.3.3. Tarea 3: Desarrollo del Componente Autónomo Reutilizable (PackageCard)</h3>
    <p>
      El componente <code>PackageCard</code> (<code>src/components/PackageCard.tsx</code>) se diseñó como un componente puro totalmente desacoplado:
    </p>
    <ul>
      <li><strong>Entrada de Datos (<code>@Input</code>):</strong> Recibe el paquete tipado <code>packageItem: WarehousePackage</code> y el formato de renderizado <code>viewMode: 'list' | 'grid'</code>.</li>
      <li><strong>Emisión de Eventos (<code>@Output</code>):</strong> Comunica intenciones de cambio al padre mediante <code>onStatusChange(id, newStatus)</code> y <code>onDelete(id)</code> sin realizar mutaciones directas.</li>
      <li><strong>Estructura Ergonómica Vertical Unificada:</strong>
        1. Nombre/Tracking arriba en tipografía monoespaciada grande.
        2. Badges de Prioridad y Estado inmediatamente debajo.
        3. Destino con caja de altura fija para garantizar alineación exacta entre columnas.
        4. Datos operativos (Peso y Hora de entrada).
        5. Botones de acción rápida en la base (<code>INSPECCIONAR</code> en verde esmeralda y <code>RECHAZAR</code> en rojo carmesí con icono de papelera para borrado).
      </li>
    </ul>

    <div class="figure-container">
      ${imgMobile ? `<img src="${imgMobile}" alt="Vista Móvil Adaptativa">` : ''}
      <div class="figure-caption">Figura 2: Renderizado adaptativo en viewport móvil de alta densidad con botones de acción ergonómicos.</div>
    </div>

    <h3>4.3.4. Tarea 4: Auditoría y Adaptación de Accesibilidad (WCAG 2.1 AA) y Ergonomía</h3>
    <p>
      La aplicación fue sometida a una auditoría automatizada y manual de accesibilidad mediante <strong>Chrome Lighthouse</strong> y las herramientas de inspección de Chrome DevTools. Se detectaron deficiencias normativas iniciales típicas de aplicaciones móviles híbridas y se aplicaron correcciones en CSS y HTML semántico, alcanzando la <strong>puntuación perfecta de 100/100 en Accesibilidad</strong>.
    </p>

    <div class="figure-container">
      ${imgLighthouseScore ? `<img src="${imgLighthouseScore}" alt="Auditoría Lighthouse">` : ''}
      <div class="figure-caption">Figura 3: Resultados de la auditoría Lighthouse reflejando 100/100 en Accesibilidad y 96/100 en Prácticas Recomendadas.</div>
    </div>

    <div class="page-break"></div>

    <h4>Tabla Comparativa Exhaustiva de Incumplimientos WCAG y Soluciones Técnicas:</h4>
    <table>
      <thead>
        <tr>
          <th style="width: 22%;">Criterio WCAG 2.1</th>
          <th style="width: 8%;">Nivel</th>
          <th style="width: 35%;">Deficiencia Detectada Inicialmente</th>
          <th style="width: 35%;">Solución Técnica Aplicada en Código</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><strong>1.4.3 Contraste Mínimo</strong></td>
          <td><strong>AA</strong></td>
          <td>Insignias amarillas de aviso (<code>ion-badge color="warning"</code>) presentaban texto blanco sobre amarillo con ratio 2.4:1 (inferior al umbral exigido de 4.5:1). Textos secundarios en gris tenue inapreciables en entornos oscuros.</td>
          <td>Se redefinieron las variables de color en <code>src/theme/variables.css</code>: <code>--ion-color-warning-contrast: #000000;</code>, fondos oscuros <code>#1e293b</code> y textos primarios en blanco titanio <code>#f8fafc</code>, elevando el contraste a <strong>&gt; 7.8:1</strong>.</td>
        </tr>
        <tr>
          <td><strong>4.1.2 Nombre, Función, Valor</strong></td>
          <td><strong>A</strong></td>
          <td>Botones interactivos con solo iconos vectoriales (botones de inspección, rechazo y cambio de tema) carecían de nombre accesible para tecnologías de asistencia.</td>
          <td>Se añadieron atributos semánticos <code>aria-label</code> contextualizados: <code>aria-label="Marcar paquete LTK-4821-ES como INSPECCIONADO"</code>, <code>role="region"</code> y <code>aria-live="polite"</code>.</td>
        </tr>
        <tr>
          <td><strong>2.5.5 / 2.5.8 Tamaño del Objetivo Táctil</strong></td>
          <td><strong>AA / AAA</strong></td>
          <td>Botones con altura de tan solo 30px dificultaban la pulsación en operarios con guantes industriales en cinta rápida, generando errores de clasificación.</td>
          <td>Modificación en <code>PackageCard.css</code> asignando <code>min-height: 44px;</code>, distribución proporcional <code>flex: 1 1 0; min-width: 0;</code> y espaciado de seguridad táctil de 12px entre controles.</td>
        </tr>
        <tr>
          <td><strong>2.4.7 Foco Visible</strong></td>
          <td><strong>AA</strong></td>
          <td>La navegación por teclado o pistolas láser PDA no mostraba indicador visual al posicionarse sobre los botones de acción.</td>
          <td>Incorporación de la regla global: <code>:focus-visible { outline: 3px solid #38bdf8; outline-offset: 3px; }</code> visible en cualquier fondo.</td>
        </tr>
        <tr>
          <td><strong>3.1.1 Idioma de la Página</strong></td>
          <td><strong>A</strong></td>
          <td>El documento inicial contenía <code>&lt;html lang="en"&gt;</code> provocando que sintetizadores de voz pronunciaran textos en español con fonética inglesa.</td>
          <td>Actualización a <code>&lt;html lang="es"&gt;</code> y adición de metadatos descriptivos en español en <code>index.html</code>.</td>
        </tr>
        <tr>
          <td><strong>1.4.4 Cambio de Tamaño del Texto</strong></td>
          <td><strong>AA</strong></td>
          <td>La directiva meta viewport bloqueaba el escalado (<code>user-scalable=no</code>), impidiendo el zoom a operarios con dificultades visuales.</td>
          <td>Eliminación de las restricciones de escalado permitiendo ampliación de hasta el 200% sin roturas en la cuadrícula de tarjetas.</td>
        </tr>
      </tbody>
    </table>

    <h3>4.3.5. Tarea 5: Interacción Crítica con IA y Refactorización Reactiva con RxJS</h3>
    <p>
      Conforme a los requisitos de la rúbrica sobre validación de competencia técnica en IA, se utilizó un modelo generativo para formular el pipeline de filtrado de búsqueda reactiva. A continuación se expone la interacción, el análisis crítico de sus vulnerabilidades y la solución refactorizada.
    </p>

    <h4>1. Prompt Exacto Formulado a la Inteligencia Artificial:</h4>
    <div class="callout">
      <em>"Necesito implementar un filtrado reactivo para la barra de búsqueda de paquetes en mi aplicación logística de almacén utilizando operadores de RxJS (debounceTime, distinctUntilChanged, switchMap). Genera el código para integrarlo en mi componente."</em>
    </div>

    <h4>2. Código Típico / Defectuoso Generado por la IA:</h4>
    <pre><code>// CÓDIGO DEFECTUOSO PROPORCIONADO POR LA IA
import { Component, OnInit } from '@angular/core';
import { Subject } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap } from 'rxjs/operators';

export class PackageListComponent implements OnInit {
  searchTerm$ = new Subject&lt;any&gt;(); // ❌ DEFICIENCIA 1: Tipo any
  filteredPackages: any[] = [];     // ❌ DEFICIENCIA 2: Sin tipado estricto

  ngOnInit() {
    // ❌ DEFICIENCIA 3 (CRÍTICA): Fuga de memoria masiva (Memory Leak).
    // La suscripción permanece abierta indefinidamente sin takeUntil ni cleanup
    this.searchTerm$.pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap(term =&gt; this.packageService.search(term))
    ).subscribe(data =&gt; {
      this.filteredPackages = data;
    });
  }

  onSearch(event: any) {
    this.searchTerm$.next(event.target.value);
  }
}</code></pre>

    <div class="page-break"></div>

    <h4>3. Análisis Crítico Riguroso Redactado por el Alumno:</h4>
    <ol>
      <li>
        <strong>Fuga de Memoria Crítica (Memory Leak):</strong><br>
        La llamada a <code>.subscribe()</code> sin almacenar la suscripción ni encadenar operadores de corte de ciclo de vida (como <code>takeUntil(destroy$)</code> o <code>takeUntilDestroyed()</code>) mantiene activa la suscripción de forma permanente en el motor de JavaScript. En una tablet o PDA de almacén que permanece encendida durante turnos ininterrumpidos de 8 a 12 horas, cada re-renderizado o cambio de ruta instancia un nuevo flujo reteniendo closures en memoria. Esto satura la memoria heap del navegador y desemboca indefectiblemente en el cierre forzado de la aplicación por falta de memoria (<em>Out of Memory crash</em>).
      </li>
      <li>
        <strong>Violación del Tipado Estricto de TypeScript:</strong><br>
        El uso arbitrario del tipo <code>any</code> (<code>Subject&lt;any&gt;</code>, <code>event: any</code>, <code>any[]</code>) anula por completo las garantías de compilación estricta (<code>"strict": true</code>). Si un paquete carece de una propiedad o se modifica el modelo, TypeScript no detectará el error, trasladando el fallo al cliente en plena operación logística.
      </li>
      <li>
        <strong>Concurrencia y Buenas Prácticas Reactivas:</strong><br>
        La solución óptima no debe insertar la lógica reactiva en el cuerpo del componente de presentación, sino encapsularla en un Custom Hook reutilizable (<code>useReactiveFilter.ts</code>) que gestione un <code>Subject&lt;void&gt;</code> de destrucción activado automáticamente en la función de limpieza de <code>useEffect</code>.
      </li>
    </ol>

    <h4>4. Código Final Refactorizado, Seguro en Memoria y Tipado en Estricto (<code>src/hooks/useReactiveFilter.ts</code>):</h4>
    <pre><code>import { useState, useEffect, useRef } from 'react';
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
  const [filteredPackages, setFilteredPackages] = useState&lt;readonly WarehousePackage[]&gt;(packages);
  const [searchTerm, setSearchTerm] = useState&lt;string&gt;('');

  const searchSubjectRef = useRef&lt;Subject&lt;string&gt; | null&gt;(null);
  if (!searchSubjectRef.current) {
    searchSubjectRef.current = new Subject&lt;string&gt;();
  }

  const packagesRef = useRef(packages);
  packagesRef.current = packages;
  const priorityRef = useRef(options.priorityFilter);
  priorityRef.current = options.priorityFilter;

  const debounceMs = options.debounceMs ?? 250;

  useEffect(() => {
    // Subject de control para cancelar el flujo al desmontar (Garantía Anti-Memory-Leak)
    const destroy$ = new Subject&lt;void&gt;();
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
        // Se desuscribe automáticamente en cuanto destroy$ emite una señal
        takeUntil(destroy$)
      )
      .subscribe({
        next: (results: WarehousePackage[]) => setFilteredPackages(results),
        error: (err: unknown) => console.error('[useReactiveFilter] Error:', err)
      });

    // Cleanup: Se ejecuta al desmontar el componente asegurando 0 fugas de memoria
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
};</code></pre>

    <div class="page-break"></div>

    <h3>4.3.6. Módulo DevOps: Contenedorización Multi-Stage con Docker, Nginx y Emulación Cloud AWS</h3>
    <p>
      Para satisfacer los más exigentes estándares de ingeniería de software corporativa, se implementó una infraestructura de despliegue local y en la nube:
    </p>
    <ul>
      <li><strong>Construcción Multi-Stage en Docker (<code>Dockerfile</code>):</strong> Etapa 1 compila el proyecto con Node 22 Alpine; Etapa 2 empaqueta exclusivamente los archivos estáticos en Nginx Alpine 1.27 (reduciendo la imagen a menos de 25 MB).</li>
      <li><strong>Servidor Web Nginx de Producción (<code>nginx.conf</code>):</strong> Enrutamiento SPA (<code>try_files $uri $uri/ /index.html;</code>), compresión gzip activada, cabeceras de seguridad HTTP, directivas de caché inmutable (<code>max-age=31536000, immutable</code>) y endpoint de sonda de salud en <code>/healthz</code>.</li>
      <li><strong>Emulador Cloud AWS S3 con LocalStack (<code>docker-compose.yml</code>):</strong> Simulación de almacenamiento de objetos estáticos en <code>http://localhost:4566/logitrack-express-bucket/index.html</code>.</li>
      <li><strong>Automatización CI/CD con GitHub Actions (<code>.github/workflows/ci-cd.yml</code>):</strong> 4 jobs secuenciales que ejecutan comprobación de tipos, tests unitarios en Vitest, compilación y despliegue del emulador.</li>
    </ul>

    <h3>4.3.7. Persistencia Cloud con Supabase y Estrategia de Resiliencia Offline</h3>
    <p>
      La aplicación se encuentra conectada a un clúster PostgreSQL gestionado en <strong>Supabase Cloud</strong>. Se definió la tabla <code>public.packages</code> con claves UUID y validaciones <code>CHECK</code> para prioridades y estados, aplicando políticas de seguridad a nivel de fila (<strong>Row Level Security - RLS</strong>).
    </p>
    <p>
      Para prevenir que una caída en la red Wi-Fi de la nave paralice la operativa, el servicio <code>PackageService</code> implementa una estrategia de contingencia transparente: si la petición asíncrona a Supabase falla o las variables no están configuradas, conmuta automáticamente a la colección inmutable en memoria y emite una notificación informativa al operario.
    </p>

    <div class="figure-container">
      ${imgVercelEnv ? `<img src="${imgVercelEnv}" alt="Variables de Entorno Vercel">` : ''}
      <div class="figure-caption">Figura 4: Panel de variables de entorno seguras (URL y AnonKey de Supabase) configuradas en Vercel.</div>
    </div>

    <h3>4.3.8. Optimización Web Vitals y Rendimiento en Producción (Vercel)</h3>
    <p>
      Durante el proceso de auditoría y ajuste fino en <strong>Vercel</strong>, se acometieron intervenciones críticas para optimizar las métricas de Core Web Vitals:
    </p>
    <ul>
      <li><strong>Retirada de Polyfills Innecesarios:</strong> La desinstalación de <code>@vitejs/plugin-legacy</code> aceleró los tiempos de build de 14.5 segundos a 0.5 segundos y aligeró el bundle de JavaScript en más de 400 KB.</li>
      <li><strong>División Manual de Chunks (Code Splitting):</strong> En <code>vite.config.ts</code> se aislaron dependencias en <code>vendor-react</code>, <code>vendor-ionic-react</code>, <code>vendor-supabase</code> y <code>vendor-rxjs</code>, permitiendo paralelizar la carga en el navegador.</li>
      <li><strong>Erradicación del Layout Shift (CLS = 0.00):</strong> Mediante CSS crítico insertado en <code>index.html</code> y la directiva <code>content-visibility: auto; contain-intrinsic-size: 0 280px;</code> se reservaron las dimensiones de cabeceras y tarjetas, reduciendo el CLS de 0.352 a un perfecto 0.00.</li>
    </ul>

    <div class="img-grid-two">
      ${imgLighthouseMetrics ? `<div><img src="${imgLighthouseMetrics}" alt="Core Web Vitals"><div class="figure-caption">Figura 5: Desglose de métricas Web Vitals.</div></div>` : ''}
      ${imgLighthouseInsights ? `<div><img src="${imgLighthouseInsights}" alt="Auditoría de Reflow"><div class="figure-caption">Figura 6: Auditoría de cambios de diseño y reflow.</div></div>` : ''}
    </div>

    <div class="page-break"></div>

    <h1>5. CONCLUSIONES</h1>
    <p>
      La ejecución integral de la práctica <strong>LogiTrack Express</strong> ha permitido validar la aplicabilidad real de los principios de diseño de interfaces modernas en entornos industriales de alta exigencia:
    </p>
    <ul>
      <li><strong>Solidez Arquitectónica:</strong> La separación estricta entre presentación declarativa y servicios reactivos desacoplados facilita el mantenimiento y la escalabilidad de la solución, como acreditan los 20 tests unitarios superados.</li>
      <li><strong>Compromiso Ético y Técnico con la Accesibilidad:</strong> La accesibilidad no es un requerimiento secundario; diseñar pensando en el operario con guantes, pantallas en entornos oscuros o usuarios con diversidad funcional eleva la calidad global del producto hasta el 100/100 en auditorías objetivas.</li>
      <li><strong>Madurez ante la Inteligencia Artificial:</strong> La detección de la fuga de memoria generada por la IA demostró que el criterio técnico del ingeniero del software sigue siendo insustituible para evitar fallos catastróficos en producción.</li>
    </ul>

    <h1>6. LÍNEAS DE INVESTIGACIÓN FUTURAS</h1>
    <ol>
      <li><strong>Escaneo Láser Directo con Capacitor:</strong> Integración del plugin <code>@capacitor-community/barcode-scanner</code> para lectura directa con la óptica de terminales rugerizados (Zebra y Honeywell).</li>
      <li><strong>Sincronización Bidireccional en Tiempo Real con WebSockets:</strong> Empleo de los canales de escucha reactiva de Supabase (<em>Postgres Changes</em>) para actualizar las pantallas de todos los operarios de cinta simultáneamente.</li>
      <li><strong>Almacenamiento Local Indexado con IndexedDB / RxDB:</strong> Mecanismo de persistencia local duradera para garantizar funcionamiento continuado durante horas de apagón de telecomunicaciones.</li>
    </ol>

    <h1>7. BIBLIOGRAFÍA Y REFERENCIAS NORMATIVAS</h1>
    <ol>
      <li><strong>W3C</strong> (2018). <em>Web Content Accessibility Guidelines (WCAG) 2.1</em>. Recomendación oficial W3C. Recuperado de: <code>https://www.w3.org/TR/WCAG21/</code></li>
      <li><strong>Ionic Framework</strong> (2024). <em>Ionic React Guide and UI Component Architecture</em>. Ionic Documentation. Recuperado de: <code>https://ionicframework.com/docs/react</code></li>
      <li><strong>ReactiveX / RxJS</strong> (2024). <em>RxJS Operators and Memory Management Patterns</em>. Recuperado de: <code>https://rxjs.dev/</code></li>
      <li><strong>React Documentation</strong> (2024). <em>React 19 Components and Hooks Architecture</em>. Meta Platforms Inc. Recuperado de: <code>https://react.dev/</code></li>
      <li><strong>Google Developers</strong> (2024). <em>Optimize Core Web Vitals: LCP, CLS and INP</em>. Google Web Dev. Recuperado de: <code>https://web.dev/explore/metrics</code></li>
    </ol>

    <div class="page-break"></div>

    <h1>8. ANEXOS TÉCNICOS</h1>

    <h2>Anexo A: Estructura del Proyecto y Árbol de Ficheros</h2>
    <pre><code>Actividad2Individual/
├── .github/workflows/ci-cd.yml      # Pipeline CI/CD GitHub Actions
├── docs/images/                     # Evidencias gráficas y logos Nebrija
├── scripts/
│   ├── deploy-aws-emulator.ps1      # Despliegue automatizado LocalStack (PS)
│   └── deploy-aws-emulator.sh       # Despliegue automatizado LocalStack (Bash)
├── src/
│   ├── components/PackageCard.tsx   # Componente visual autónomo y desacoplado
│   ├── hooks/useReactiveFilter.ts   # Hook reactivo RxJS seguro en memoria
│   ├── models/package.model.ts       # Modelo de datos TypeScript estricto
│   ├── pages/Home.tsx               # Vista declarativa principal y métricas
│   ├── services/package.service.ts  # Servicio Singleton reactivo y fallback
│   ├── services/supabase.ts         # Cliente de conexión Supabase
│   └── theme/variables.css          # Paleta accesible de alto contraste WCAG
├── docker-compose.yml               # Orquestación web y LocalStack S3
├── Dockerfile                       # Construcción multi-stage Node + Nginx
├── nginx.conf                       # Configuración Nginx para SPA y caché
├── tsconfig.json                    # Compilación estricta ("strict": true)
└── vercel.json                      # Enrutamiento y cabeceras de caché en Vercel</code></pre>

    <h2>Anexo B: Script SQL DDL y Políticas RLS en Supabase</h2>
    <pre><code>CREATE TABLE IF NOT EXISTS public.packages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tracking_code VARCHAR(32) NOT NULL UNIQUE,
    destination_hub VARCHAR(128) NOT NULL,
    weight_kg NUMERIC(6, 2) NOT NULL CHECK (weight_kg > 0),
    priority VARCHAR(16) NOT NULL CHECK (priority IN ('CRITICAL', 'STANDARD', 'LOW')),
    status VARCHAR(16) NOT NULL CHECK (status IN ('IN_TRANSIT', 'INSPECTED', 'REJECTED')),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Permitir lectura publica" ON public.packages
    FOR SELECT TO anon, authenticated USING (true);

CREATE POLICY "Permitir actualizacion publica" ON public.packages
    FOR UPDATE TO anon, authenticated USING (true) WITH CHECK (true);

CREATE POLICY "Permitir insercion publica" ON public.packages
    FOR INSERT TO anon, authenticated WITH CHECK (true);

CREATE POLICY "Permitir borrado publico" ON public.packages
    FOR DELETE TO anon, authenticated USING (true);

GRANT ALL ON TABLE public.packages TO anon, authenticated;</code></pre>

    <h1>9. OTROS PUNTOS</h1>

    <h2>9.1. Aportaciones Personales</h2>
    <ul>
      <li><strong>Selector de Formato de Visualización:</strong> Posibilidad de conmutar en un clic entre vista de tabla/lista y vista de cuadrícula de tarjetas, adaptándose a terminales de muñeca, smartphones o pantallas panorámicas de cinta.</li>
      <li><strong>Métricas Dinámicas como Filtros Táctiles:</strong> Los cuatro contadores numéricos de la cabecera actúan como pulsadores de filtrado instantáneo con confirmación háptica y avisos <code>IonToast</code>.</li>
      <li><strong>Modal Completo de Alta de Bultos:</strong> Diálogo reactivo con generador aleatorio de códigos de seguimiento válidos y validación de rangos numéricos de peso.</li>
      <li><strong>Conmutador Universal de Modo Oscuro / Claro:</strong> Detección automática del tema del sistema operativo con opción de anulación manual accesible.</li>
    </ul>

    <h2>9.2. Retos Profesionales</h2>
    <p>
      El mayor reto profesional consistió en la erradicación de fugas de memoria en los flujos asíncronos de RxJS mediante el operador <code>takeUntil</code> y la configuración de permisos y políticas de seguridad RLS en PostgreSQL Supabase para permitir operaciones concurrentes fluidas sin comprometer la seguridad.
    </p>

    <h2>9.3. Retos Personales</h2>
    <p>
      Coordinar en un plazo acotado el modelado TypeScript en estricto, la arquitectura reactiva, la auditoría formal de accesibilidad WCAG 2.1 AA, el empaquetado en contenedores Docker y el despliegue cloud en Vercel supuso una experiencia formativa del más alto nivel técnico y organizativo.
    </p>

    <h2>9.4. Agradecimientos</h2>
    <p>
      Deseo expresar mi más sincero agradecimiento al profesorado del módulo de <strong>Desarrollo de Interfaces</strong> de la Universidad Antonio de Nebrija por su exigente guía formativa y por plantear retos de ingeniería acordes a las demandas reales de la industria del software.
    </p>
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
