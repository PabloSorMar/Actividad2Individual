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

/**
 * Interfaz para el mapeo con la base de datos Supabase
 * (donde las columnas suelen usar snake_case y timestamp en ISO string)
 */
export interface SupabasePackageRow {
  id: string;
  tracking_code: string;
  destination_hub: string;
  weight_kg: number;
  priority: PackagePriority;
  status: PackageStatus;
  created_at: string;
}
