-- ==============================================================================
-- LogiTrack Express - Esquema de Base de Datos para Supabase (Tarea 1, 2 y 3)
-- ==============================================================================

-- 1. Crear extensión para generación de UUIDs si no existe
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. Eliminar tabla si ya existiera previamente
DROP TABLE IF EXISTS public.packages CASCADE;

-- 3. Crear tabla 'packages' con tipado estricto y restricciones (constraints)
CREATE TABLE public.packages (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    tracking_code VARCHAR(20) NOT NULL UNIQUE,
    destination_hub VARCHAR(150) NOT NULL,
    weight_kg NUMERIC(6, 2) NOT NULL CHECK (weight_kg > 0),
    priority VARCHAR(20) NOT NULL CHECK (priority IN ('CRITICAL', 'STANDARD', 'LOW')),
    status VARCHAR(20) NOT NULL DEFAULT 'IN_TRANSIT' CHECK (status IN ('IN_TRANSIT', 'INSPECTED', 'REJECTED')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT timezone('utc'::text, now())
);

-- 4. Añadir restricción para el formato de tracking requerido: LTK-XXXX-ES
ALTER TABLE public.packages
    ADD CONSTRAINT check_tracking_format
    CHECK (tracking_code ~ '^LTK-[0-9]{4}-ES$');

-- 5. Crear índices para optimizar consultas de búsqueda y filtros
CREATE INDEX idx_packages_tracking ON public.packages (tracking_code);
CREATE INDEX idx_packages_priority ON public.packages (priority);
CREATE INDEX idx_packages_status ON public.packages (status);
CREATE INDEX idx_packages_created_at ON public.packages (created_at DESC);

-- 6. Configurar Row Level Security (RLS) y Políticas de Acceso Público / Anon
ALTER TABLE public.packages ENABLE ROW LEVEL SECURITY;

-- Permitir lectura pública a clientes autenticados y anónimos (anon key)
CREATE POLICY "Permitir lectura publica a anon"
    ON public.packages
    FOR SELECT
    TO anon, authenticated
    USING (true);

-- Permitir actualización pública (ej. cambio de estado de paquetes en cinta)
CREATE POLICY "Permitir actualizacion a anon"
    ON public.packages
    FOR UPDATE
    TO anon, authenticated
    USING (true)
    WITH CHECK (true);

-- Permitir inserción a anon
CREATE POLICY "Permitir insercion a anon"
    ON public.packages
    FOR INSERT
    TO anon, authenticated
    WITH CHECK (true);

-- Permitir eliminación a anon
CREATE POLICY "Permitir eliminacion a anon"
    ON public.packages
    FOR DELETE
    TO anon, authenticated
    USING (true);

-- 7. Conceder permisos de acceso a la tabla y secuencias para anon y authenticated
GRANT USAGE ON SCHEMA public TO anon, authenticated;
GRANT ALL ON TABLE public.packages TO anon, authenticated, service_role;
GRANT ALL ON ALL SEQUENCES IN SCHEMA public TO anon, authenticated, service_role;
