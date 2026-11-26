import { WarehousePackage, PackageStatus, SupabasePackageRow } from '../models/package.model';
import { INITIAL_PACKAGES } from './mockData';
import { supabase, isSupabaseConfigured } from './supabase';

type PackageListener = (packages: readonly WarehousePackage[]) => void;

/**
 * Servicio de gestión de paquetes para LogiTrack Express.
 * Soporta almacenamiento reactivo en memoria con fallback automático y
 * sincronización con Supabase (REST API) cuando las credenciales están configuradas.
 */
export class PackageService {
  private static instance: PackageService;

  // Estado inmutable en memoria
  private packages: WarehousePackage[] = [...INITIAL_PACKAGES];
  private listeners: Set<PackageListener> = new Set();
  private isConnectedToSupabase: boolean = false;

  private constructor() {
    this.checkConnection();
  }

  public static getInstance(): PackageService {
    if (!PackageService.instance) {
      PackageService.instance = new PackageService();
    }
    return PackageService.instance;
  }

  public isUsingSupabase(): boolean {
    return this.isConnectedToSupabase;
  }

  /**
   * Suscribe un listener para recibir actualizaciones de estado reactivas
   */
  public subscribe(listener: PackageListener): () => void {
    this.listeners.add(listener);
    // Emite el estado actual de inmediato
    listener(this.getSnapshot());
    return () => {
      this.listeners.delete(listener);
    };
  }

  /**
   * Devuelve una instantánea inmutable del estado actual
   */
  public getSnapshot(): readonly WarehousePackage[] {
    return Object.freeze([...this.packages]);
  }

  private notify(): void {
    const snapshot = this.getSnapshot();
    for (const listener of this.listeners) {
      listener(snapshot);
    }
  }

  private checkConnection(): void {
    this.isConnectedToSupabase = isSupabaseConfigured();
  }

  /**
   * Obtiene todos los paquetes (desde Supabase si está disponible, o del estado en memoria)
   */
  public async getPackages(): Promise<readonly WarehousePackage[]> {
    if (isSupabaseConfigured() && supabase) {
      try {
        const { data, error } = await supabase
          .from('packages')
          .select('*')
          .order('created_at', { ascending: false });

        if (error) {
          console.warn('[PackageService] Supabase error, usando datos en memoria:', error.message);
          this.isConnectedToSupabase = false;
        } else if (data && data.length > 0) {
          this.isConnectedToSupabase = true;
          this.packages = data.map((row: SupabasePackageRow) => ({
            id: row.id,
            trackingCode: row.tracking_code,
            destinationHub: row.destination_hub,
            weightKg: Number(row.weight_kg),
            priority: row.priority,
            status: row.status,
            timestamp: new Date(row.created_at)
          }));
          this.notify();
          return this.getSnapshot();
        }
      } catch (err) {
        console.warn('[PackageService] No se pudo conectar a Supabase, usando fallback local:', err);
        this.isConnectedToSupabase = false;
      }
    }

    return this.getSnapshot();
  }

  /**
   * Actualiza el estado de un paquete de forma inmutable y reactiva
   */
  public async updatePackageStatus(
    id: string,
    newStatus: PackageStatus
  ): Promise<WarehousePackage> {
    const existingIndex = this.packages.findIndex((p) => p.id === id);
    if (existingIndex === -1) {
      throw new Error(`Paquete con ID ${id} no encontrado.`);
    }

    const current = this.packages[existingIndex];
    const updatedPackage: WarehousePackage = {
      ...current,
      status: newStatus
    };

    // Actualización inmutable del array
    this.packages = this.packages.map((pkg) => (pkg.id === id ? updatedPackage : pkg));
    this.notify();

    // Si Supabase está disponible, sincroniza el cambio
    if (isSupabaseConfigured() && supabase) {
      try {
        const { error } = await supabase
          .from('packages')
          .update({ status: newStatus })
          .eq('id', id);

        if (error) {
          console.error('[PackageService] Error actualizando en Supabase:', error.message);
        }
      } catch (err) {
        console.error('[PackageService] Excepción al actualizar en Supabase:', err);
      }
    }

    return updatedPackage;
  }

  /**
   * Restaura los datos mockeados iniciales (útil para pruebas y demostraciones)
   */
  public resetToMockData(): void {
    this.packages = [...INITIAL_PACKAGES];
    this.notify();
  }
}

export const packageService = PackageService.getInstance();
