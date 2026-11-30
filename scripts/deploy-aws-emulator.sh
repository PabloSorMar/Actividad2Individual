#!/usr/bin/env bash
# ==============================================================================
# Script de Despliegue Local en Docker y Emulador AWS (Bash para Linux/macOS)
# ==============================================================================

set -e

echo "=========================================================="
echo " LogiTrack Express - Despliegue en Docker + Emulador AWS "
echo "=========================================================="

echo -e "\n[Paso 1/3] Compilando la aplicacion para produccion (npm run build)..."
npm run build

echo -e "\n[Paso 2/3] Reconstruyendo y levantando contenedores (Web Nginx + LocalStack S3 + Deployer)..."
docker compose down --remove-orphans
docker compose build --no-cache logitrack-web
docker compose up -d --force-recreate

echo -e "\n[Paso 3/3] Verificando estado de los contenedores..."
docker compose ps

echo -e "\n=========================================================="
echo " DESPLIEGUE LOCAL COMPLETADO CON EXITO "
echo "=========================================================="
echo "-> Aplicacion en Contenedor Docker (Nginx): http://localhost:8080"
echo "-> Endpoint de Salud (Health Check):       http://localhost:8080/healthz"
echo "-> Emulador AWS LocalStack (S3 Bucket):    http://localhost:4566/logitrack-express-bucket/index.html"
echo "=========================================================="
