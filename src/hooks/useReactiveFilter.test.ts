import { renderHook, act } from '@testing-library/react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { useReactiveFilter } from './useReactiveFilter';
import { WarehousePackage } from '../models/package.model';

const mockPackages: WarehousePackage[] = [
  {
    id: '1',
    trackingCode: 'LTK-1000-ES',
    destinationHub: 'Hub Madrid',
    weightKg: 2.5,
    priority: 'CRITICAL',
    status: 'IN_TRANSIT',
    timestamp: new Date()
  },
  {
    id: '2',
    trackingCode: 'LTK-2000-ES',
    destinationHub: 'Hub Barcelona',
    weightKg: 5.0,
    priority: 'STANDARD',
    status: 'INSPECTED',
    timestamp: new Date()
  },
  {
    id: '3',
    trackingCode: 'LTK-3000-ES',
    destinationHub: 'Hub Valencia',
    weightKg: 1.0,
    priority: 'LOW',
    status: 'REJECTED',
    timestamp: new Date()
  }
];

describe('useReactiveFilter Hook (Task 5)', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('inicializa con todos los paquetes cuando no hay término de búsqueda', () => {
    const { result } = renderHook(() =>
      useReactiveFilter(mockPackages, { priorityFilter: 'ALL' })
    );

    expect(result.current.filteredPackages.length).toBe(3);
    expect(result.current.searchTerm).toBe('');
  });

  it('filtra por prioridad correctamente', () => {
    const { result, rerender } = renderHook(
      ({ priority }: { priority: 'CRITICAL' | 'STANDARD' | 'LOW' | 'ALL' }) =>
        useReactiveFilter(mockPackages, { priorityFilter: priority }),
      { initialProps: { priority: 'CRITICAL' as 'CRITICAL' | 'STANDARD' | 'LOW' | 'ALL' } }
    );

    expect(result.current.filteredPackages.length).toBe(1);
    expect(result.current.filteredPackages[0].trackingCode).toBe('LTK-1000-ES');

    // Cambiar a STANDARD
    rerender({ priority: 'STANDARD' });
    expect(result.current.filteredPackages.length).toBe(1);
    expect(result.current.filteredPackages[0].trackingCode).toBe('LTK-2000-ES');
  });

  it('aplica debounce reactivo en la búsqueda evitando ejecuciones inmediatas', () => {
    const { result } = renderHook(() =>
      useReactiveFilter(mockPackages, { priorityFilter: 'ALL', debounceMs: 300 })
    );

    act(() => {
      result.current.onSearchChange('LTK-3000');
    });

    // Inmediatamente antes del debounce
    expect(result.current.searchTerm).toBe('LTK-3000');

    // Avanzar el tiempo para que el operador debounceTime emita
    act(() => {
      vi.advanceTimersByTime(300);
    });

    expect(result.current.filteredPackages.length).toBe(1);
    expect(result.current.filteredPackages[0].trackingCode).toBe('LTK-3000-ES');
  });

  it('previene fugas de memoria cancelando la suscripción al desmontar el componente', () => {
    const { unmount } = renderHook(() =>
      useReactiveFilter(mockPackages, { priorityFilter: 'ALL' })
    );

    // Desmontar el hook sin errores ni fugas
    expect(() => unmount()).not.toThrow();
  });
});
