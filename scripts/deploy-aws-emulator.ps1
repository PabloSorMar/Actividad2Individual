# ==============================================================================
# Script de Despliegue Local en Docker y Emulador AWS (PowerShell para Windows)
# ==============================================================================

Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host " LogiTrack Express - Despliegue en Docker + Emulador AWS " -ForegroundColor Cyan
Write-Host "==========================================================" -ForegroundColor Cyan

# 1. Compilar la aplicación estática localmente
Write-Host "`n[Paso 1/3] Compilando la aplicacion para produccion (npm run build)..." -ForegroundColor Yellow
npm run build

if ($LASTEXITCODE -ne 0) {
    Write-Host "[ERROR] Fallo la compilacion. Revisa los errores de TypeScript o Vite." -ForegroundColor Red
    exit 1
}

# 2. Levantar los contenedores de Docker y el Emulador AWS (Reconstruccion limpia sin cache)
Write-Host "`n[Paso 2/3] Reconstruyendo y levantando contenedores (Web Nginx + LocalStack S3 + Deployer)..." -ForegroundColor Yellow
docker compose down --remove-orphans
docker compose build --no-cache logitrack-web
docker compose up -d --force-recreate

# 3. Comprobar estado de los servicios
Write-Host "`n[Paso 3/3] Verificando estado de los contenedores..." -ForegroundColor Yellow
docker compose ps

Write-Host "`n==========================================================" -ForegroundColor Green
Write-Host " DESPLIEGUE LOCAL COMPLETADO CON EXITO " -ForegroundColor Green
Write-Host "==========================================================" -ForegroundColor Green
Write-Host "-> Aplicacion en Contenedor Docker (Nginx): http://localhost:8080" -ForegroundColor White
Write-Host "-> Endpoint de Salud (Health Check):       http://localhost:8080/healthz" -ForegroundColor White
Write-Host "-> Emulador AWS LocalStack (S3 Bucket):    http://localhost:4566/logitrack-express-bucket/index.html" -ForegroundColor White
Write-Host "==========================================================" -ForegroundColor Green
