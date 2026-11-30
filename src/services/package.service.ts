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
   * Crea e inserta un nuevo paquete tanto en Supabase (si está configurado) como en el estado local
   */
  public async createPackage(
    newPkg: Omit<WarehousePackage, 'id' | 'timestamp'>
  ): Promise<WarehousePackage> {
    // Si Supabase está disponible, realiza la inserción en la base de datos remota
    if (isSupabaseConfigured() && supabase) {
      try {
        const { data, error } = await supabase
          .from('packages')
          .insert([
            {
              tracking_code: newPkg.trackingCode,
              destination_hub: newPkg.destinationHub,
              weight_kg: newPkg.weightKg,
              priority: newPkg.priority,
              status: newPkg.status
            }
          ])
          .select()
          .single();

        if (error) {
          console.error('[PackageService] Error insertando en Supabase:', error.message);
          throw new Error(`Error en Supabase: ${error.message}. Por favor, ejecuta el script de permisos SQL en Supabase.`);
        } else if (data) {
          const created: WarehousePackage = {
            id: data.id,
            trackingCode: data.tracking_code,
            destinationHub: data.destination_hub,
            weightKg: Number(data.weight_kg),
            priority: data.priority,
            status: data.status,
            timestamp: new Date(data.created_at)
          };
          this.packages = [created, ...this.packages];
          this.notify();
          return created;
        }
      } catch (err) {
        console.error('[PackageService] Excepción al insertar en Supabase:', err);
        throw err;
      }
    }

    // Fallback reactivo en memoria si Supabase no está configurado o falla
    const localCreated: WarehousePackage = {
      id: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : `local-${Date.now()}`,
      trackingCode: newPkg.trackingCode,
      destinationHub: newPkg.destinationHub,
      weightKg: newPkg.weightKg,
      priority: newPkg.priority,
      status: newPkg.status,
      timestamp: new Date()
    };

    this.packages = [localCreated, ...this.packages];
    this.notify();
    return localCreated;
  }

  /**
   * Elimina un paquete de la base de datos Supabase y del estado en memoria
   */
  public async deletePackage(id: string): Promise<void> {
    // Si Supabase está disponible, elimina el registro remoto
    if (isSupabaseConfigured() && supabase) {
      try {
        const { error } = await supabase
          .from('packages')
          .delete()
          .eq('id', id);

        if (error) {
          console.error('[PackageService] Error eliminando en Supabase:', error.message);
          throw new Error(`Error en Supabase: ${error.message}. Por favor, ejecuta el script de permisos SQL en Supabase.`);
        }
      } catch (err) {
        console.error('[PackageService] Excepción al eliminar en Supabase:', err);
        throw err;
      }
    }

    // Actualización inmutable del estado local
    this.packages = this.packages.filter((pkg) => pkg.id !== id);
    this.notify();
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
