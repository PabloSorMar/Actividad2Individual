-- ==============================================================================
-- LogiTrack Express - Registros Iniciales (Seed Data)
-- Cumple con el formato de tracking LTK-XXXX-ES y el modelo WarehousePackage
-- ==============================================================================

INSERT INTO public.packages (id, tracking_code, destination_hub, weight_kg, priority, status, created_at)
VALUES
    (
        'f47ac10b-58cc-4372-a567-0e02b2c3d479',
        'LTK-1092-ES',
        'Hub Central Madrid (Getafe)',
        3.45,
        'CRITICAL',
        'IN_TRANSIT',
        '2026-11-26 08:30:00+00'
    ),
    (
        'a9b2c3d4-e5f6-4a1b-8c2d-3e4f5a6b7c8d',
        'LTK-4821-ES',
        'Hub Barcelona Nord (Zona Franca)',
        12.80,
        'STANDARD',
        'INSPECTED',
        '2026-11-26 09:15:00+00'
    ),
    (
        'd3e4f5a6-b7c8-4d9e-0f1a-2b3c4d5e6f7a',
        'LTK-9345-ES',
        'Hub Valencia Sur (Riba-roja)',
        0.75,
        'LOW',
        'IN_TRANSIT',
        '2026-11-26 10:05:00+00'
    ),
    (
        'e2f3a4b5-c6d7-4e8f-9a0b-1c2d3e4f5a6b',
        'LTK-7712-ES',
        'Hub Sevilla Este (La Rinconada)',
        18.20,
        'CRITICAL',
        'REJECTED',
        '2026-11-26 11:20:00+00'
    ),
    (
        'b1c2d3e4-f5a6-4b7c-8d9e-0f1a2b3c4d5e',
        'LTK-3041-ES',
        'Hub Bilbao Puerto (Zierbena)',
        5.60,
        'STANDARD',
        'IN_TRANSIT',
        '2026-11-26 12:00:00+00'
    ),
    (
        'c8d9e0f1-a2b3-4c4d-5e6f-7a8b9c0d1e2f',
        'LTK-8854-ES',
        'Hub Zaragoza Plataforma (PLAZA)',
        8.90,
        'STANDARD',
        'INSPECTED',
        '2026-11-26 13:45:00+00'
    )
ON CONFLICT (tracking_code) DO NOTHING;
