import { WarehousePackage } from '../models/package.model';

export const INITIAL_PACKAGES: WarehousePackage[] = [
  {
    id: 'f47ac10b-58cc-4372-a567-0e02b2c3d479',
    trackingCode: 'LTK-1092-ES',
    destinationHub: 'Hub Central Madrid (Getafe)',
    weightKg: 3.45,
    priority: 'CRITICAL',
    status: 'IN_TRANSIT',
    timestamp: new Date('2026-11-26T08:30:00Z')
  },
  {
    id: 'a9b2c3d4-e5f6-4a1b-8c2d-3e4f5a6b7c8d',
    trackingCode: 'LTK-4821-ES',
    destinationHub: 'Hub Barcelona Nord (Zona Franca)',
    weightKg: 12.80,
    priority: 'STANDARD',
    status: 'INSPECTED',
    timestamp: new Date('2026-11-26T09:15:00Z')
  },
  {
    id: 'd3e4f5a6-b7c8-4d9e-0f1a-2b3c4d5e6f7a',
    trackingCode: 'LTK-9345-ES',
    destinationHub: 'Hub Valencia Sur (Riba-roja)',
    weightKg: 0.75,
    priority: 'LOW',
    status: 'IN_TRANSIT',
    timestamp: new Date('2026-11-26T10:05:00Z')
  },
  {
    id: 'e2f3a4b5-c6d7-4e8f-9a0b-1c2d3e4f5a6b',
    trackingCode: 'LTK-7712-ES',
    destinationHub: 'Hub Sevilla Este (La Rinconada)',
    weightKg: 18.20,
    priority: 'CRITICAL',
    status: 'REJECTED',
    timestamp: new Date('2026-11-26T11:20:00Z')
  },
  {
    id: 'b1c2d3e4-f5a6-4b7c-8d9e-0f1a2b3c4d5e',
    trackingCode: 'LTK-3041-ES',
    destinationHub: 'Hub Bilbao Puerto (Zierbena)',
    weightKg: 5.60,
    priority: 'STANDARD',
    status: 'IN_TRANSIT',
    timestamp: new Date('2026-11-26T12:00:00Z')
  },
  {
    id: 'c8d9e0f1-a2b3-4c4d-5e6f-7a8b9c0d1e2f',
    trackingCode: 'LTK-8854-ES',
    destinationHub: 'Hub Zaragoza Plataforma (PLAZA)',
    weightKg: 8.90,
    priority: 'STANDARD',
    status: 'INSPECTED',
    timestamp: new Date('2026-11-26T13:45:00Z')
  }
];
