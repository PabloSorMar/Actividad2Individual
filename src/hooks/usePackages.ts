import { useEffect, useState, useCallback } from 'react';
import { WarehousePackage, PackageStatus } from '../models/package.model';
import { packageService } from '../services/package.service';

export interface UsePackagesResult {
  packages: readonly WarehousePackage[];
  loading: boolean;
  error: string | null;
  isUsingSupabase: boolean;
  updateStatus: (id: string, newStatus: PackageStatus) => Promise<void>;
  createPackage: (newPkg: Omit<WarehousePackage, 'id' | 'timestamp'>) => Promise<WarehousePackage>;
  deletePackage: (id: string) => Promise<void>;
  refresh: () => Promise<void>;
}

/**
 * Hook reactivo para consumir y sincronizar el estado de paquetes en la vista
 */
export const usePackages = (): UsePackagesResult => {
  const [packages, setPackages] = useState<readonly WarehousePackage[]>(packageService.getSnapshot());
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Suscripción reactiva al servicio
    const unsubscribe = packageService.subscribe((updatedPackages) => {
      setPackages(updatedPackages);
    });

    // Carga inicial (desde Supabase si está disponible, o mock data)
    let isMounted = true;
    const loadInitialData = async () => {
      setLoading(true);
      setError(null);
      try {
        await packageService.getPackages();
      } catch (err: unknown) {
        if (isMounted) {
          setError(err instanceof Error ? err.message : 'Error al cargar paquetes');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadInitialData();

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  const updateStatus = useCallback(async (id: string, newStatus: PackageStatus) => {
    try {
      await packageService.updatePackageStatus(id, newStatus);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error al actualizar estado');
      throw err;
    }
  }, []);

  const createPackage = useCallback(
    async (newPkg: Omit<WarehousePackage, 'id' | 'timestamp'>) => {
      try {
        return await packageService.createPackage(newPkg);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : 'Error al crear paquete');
        throw err;
      }
    },
    []
  );

  const deletePackage = useCallback(async (id: string) => {
    try {
      await packageService.deletePackage(id);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error al eliminar paquete');
      throw err;
    }
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      await packageService.getPackages();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Error al recargar');
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    packages,
    loading,
    error,
    isUsingSupabase: packageService.isUsingSupabase(),
    updateStatus,
    createPackage,
    deletePackage,
    refresh
  };
};
