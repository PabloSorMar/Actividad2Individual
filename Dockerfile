# ==============================================================================
# Dockerfile Multi-Stage para LogiTrack Express (Ionic React + TypeScript)
# Optimizado para entornos de producción, tamaño reducido y alta seguridad
# ==============================================================================

# ------------------------------------------------------------------------------
# Stage 1: Build de la aplicación (Node.js LTS Alpine)
# ------------------------------------------------------------------------------
FROM node:22-alpine AS builder

WORKDIR /app

# Instalar dependencias mediante package-lock.json limpio
COPY package*.json ./
RUN npm ci

# Copiar el código fuente completo
COPY . .

# Variables de entorno opcionales para la compilación (por defecto modo contingencia / supabase configurable)
ARG VITE_SUPABASE_URL=https://placeholder.supabase.co
ARG VITE_SUPABASE_ANON_KEY=placeholder-anon-key
ENV VITE_SUPABASE_URL=$VITE_SUPABASE_URL
ENV VITE_SUPABASE_ANON_KEY=$VITE_SUPABASE_ANON_KEY

# Comprobación de tipos TypeScript y build de producción con Vite
RUN npm run build

# ------------------------------------------------------------------------------
# Stage 2: Servidor web ligero Nginx Alpine para servir los estáticos (SPA)
# ------------------------------------------------------------------------------
FROM nginx:1.27-alpine AS production

LABEL maintainer="PabloSorMar"
LABEL application="LogiTrack Express - Cinta de Almacén"

# Eliminar configuración por defecto de Nginx
RUN rm -rf /etc/nginx/conf.d/*

# Copiar configuración personalizada para SPA y compresión Gzip
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copiar los artefactos estáticos compilados desde la fase builder
COPY --from=builder /app/dist /usr/share/nginx/html

# Exponer el puerto HTTP 80
EXPOSE 80

# Comprobación de salud del contenedor
HEALTHCHECK --interval=15s --timeout=3s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://127.0.0.1/healthz || exit 1

# Iniciar servidor Nginx en primer plano
CMD ["nginx", "-g", "daemon off;"]
