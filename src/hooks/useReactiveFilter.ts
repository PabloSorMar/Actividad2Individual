import { useState, useEffect, useRef } from 'react';
import { Subject, of } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, takeUntil } from 'rxjs/operators';
import { WarehousePackage, PackagePriority, PackageStatus } from '../models/package.model';

export interface ReactiveFilterOptions {
  debounceMs?: number;
  priorityFilter: PackagePriority | 'ALL';
  statusFilter?: PackageStatus | 'ALL';
}

/**
 * Hook de filtrado reactivo optimizado (Tarea 5).
 * Resuelve las debilidades del código típico generado por IA:
 * 1. PREVENCIÓN DE FUGAS DE MEMORIA: Utiliza el operador takeUntil vinculado a un destroy$ Subject
 *    en el cleanup de useEffect, garantizando la desuscripción de todos los observables al desmontar.
 * 2. TIPADO ESTRICTO: Tipado explícito con WarehousePackage, PackagePriority y PackageStatus.
 * 3. CONTROL DE CONCURRENCIA: switchMap cancela automáticamente búsquedas intermedias en vuelo.
 */
export const useReactiveFilter = (
  packages: readonly WarehousePackage[],
  options: ReactiveFilterOptions
) => {
  const [filteredPackages, setFilteredPackages] = useState<readonly WarehousePackage[]>(packages);
  const [searchTerm, setSearchTerm] = useState<string>('');

  // Subject reactivo para emitir los términos de búsqueda
  const searchSubjectRef = useRef<Subject<string> | null>(null);

  if (!searchSubjectRef.current) {
    searchSubjectRef.current = new Subject<string>();
  }

  // Mantener referencia actualizada de paquetes y filtros sin romper el pipeline
  const packagesRef = useRef(packages);
  packagesRef.current = packages;

  const priorityRef = useRef(options.priorityFilter);
  priorityRef.current = options.priorityFilter;

  const statusRef = useRef(options.statusFilter ?? 'ALL');
  statusRef.current = options.statusFilter ?? 'ALL';

  const debounceMs = options.debounceMs ?? 250;

  useEffect(() => {
    // Subject de control para la cancelación de la suscripción (Previene fugas de memoria)
    const destroy$ = new Subject<void>();
    const search$ = searchSubjectRef.current;

    if (!search$) return;

    search$
      .pipe(
        // Espera a que el operario detenga la escritura (anti-rebote)
        debounceTime(debounceMs),
        // Evita procesar valores idénticos consecutivos
        distinctUntilChanged(),
        // switchMap cancela la operación anterior si llega un nuevo término en vuelo
        switchMap((query: string) => {
          const cleanQuery = query.trim().toLowerCase();
          const currentPriority = priorityRef.current;
          const currentStatus = statusRef.current;

          const results = packagesRef.current.filter((pkg: WarehousePackage) => {
            const matchesSearch =
              cleanQuery === '' || pkg.trackingCode.toLowerCase().includes(cleanQuery);
            const matchesPriority =
              currentPriority === 'ALL' || pkg.priority === currentPriority;
            const matchesStatus =
              currentStatus === 'ALL' || pkg.status === currentStatus;
            return matchesSearch && matchesPriority && matchesStatus;
          });

          return of(results);
        }),
        // Garantiza que la suscripción se cancela al desmontar el componente o reiniciar el efecto
        takeUntil(destroy$)
      )
      .subscribe({
        next: (results: WarehousePackage[]) => {
          setFilteredPackages(results);
        },
        error: (err: unknown) => {
          console.error('[useReactiveFilter] Error en el flujo reactivo:', err);
        }
      });

    // Cleanup: emite la señal de destrucción para cancelar la suscripción huérfana en memoria
    return () => {
      destroy$.next();
      destroy$.complete();
    };
  }, [debounceMs]);

  // Sincronizar inmediatamente cuando cambia la lista de paquetes o los filtros
  useEffect(() => {
    const cleanQuery = searchTerm.trim().toLowerCase();
    const currentPriority = options.priorityFilter;
    const currentStatus = options.statusFilter ?? 'ALL';

    const results = packages.filter((pkg: WarehousePackage) => {
      const matchesSearch =
        cleanQuery === '' || pkg.trackingCode.toLowerCase().includes(cleanQuery);
      const matchesPriority =
        currentPriority === 'ALL' || pkg.priority === currentPriority;
      const matchesStatus =
        currentStatus === 'ALL' || pkg.status === currentStatus;
      return matchesSearch && matchesPriority && matchesStatus;
    });

    setFilteredPackages(results);
  }, [packages, options.priorityFilter, options.statusFilter, searchTerm]);

  const onSearchChange = (term: string) => {
    setSearchTerm(term);
    searchSubjectRef.current?.next(term);
  };

  return {
    searchTerm,
    filteredPackages,
    onSearchChange
  };
};
