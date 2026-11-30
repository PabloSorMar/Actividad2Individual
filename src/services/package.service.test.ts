import { describe, it, expect, beforeEach, vi } from 'vitest';
import { packageService } from './package.service';

vi.mock('./supabase', () => ({
  isSupabaseConfigured: () => false,
  supabase: null
}));

describe('PackageService (Task 1)', () => {
  beforeEach(() => {
    packageService.resetToMockData();
  });

  it('debe inicializar con los paquetes mockeados requeridos', () => {
    const packages = packageService.getSnapshot();
    expect(packages.length).toBeGreaterThanOrEqual(5);

    // Verificar estructura estricta del modelo
    const sample = packages[0];
    expect(sample).toHaveProperty('id');
    expect(sample).toHaveProperty('trackingCode');
    expect(sample).toHaveProperty('destinationHub');
    expect(sample).toHaveProperty('weightKg');
    expect(sample).toHaveProperty('priority');
    expect(sample).toHaveProperty('status');
    expect(sample).toHaveProperty('timestamp');

    // Verificar formato LTK-XXXX-ES
    expect(sample.trackingCode).toMatch(/^LTK-\d{4}-ES$/);
  });

  it('debe actualizar el estado de un paquete de forma inmutable y reactiva', async () => {
    const packagesBefore = packageService.getSnapshot();
    const target = packagesBefore[0];

    const updated = await packageService.updatePackageStatus(target.id, 'INSPECTED');
    expect(updated.status).toBe('INSPECTED');

    const packagesAfter = packageService.getSnapshot();
    const updatedInList = packagesAfter.find((p) => p.id === target.id);
    expect(updatedInList?.status).toBe('INSPECTED');

    // Verificar inmutabilidad: el array devuelto no debe ser la misma referencia
    expect(packagesBefore).not.toBe(packagesAfter);
  });

  it('debe registrar y añadir un nuevo paquete de forma reactiva', async () => {
    const packagesBefore = packageService.getSnapshot();
    const initialCount = packagesBefore.length;

    const newPkg = await packageService.createPackage({
      trackingCode: 'LTK-9999-ES',
      destinationHub: 'Hub Pruebas Unitarias (TST-01)',
      weightKg: 5.75,
      priority: 'CRITICAL',
      status: 'IN_TRANSIT'
    });

    expect(newPkg.id).toBeDefined();
    expect(newPkg.trackingCode).toBe('LTK-9999-ES');
    expect(newPkg.destinationHub).toBe('Hub Pruebas Unitarias (TST-01)');
    expect(newPkg.weightKg).toBe(5.75);

    const packagesAfter = packageService.getSnapshot();
    expect(packagesAfter.length).toBe(initialCount + 1);
    expect(packagesAfter.some((p) => p.trackingCode === 'LTK-9999-ES')).toBe(true);
  });

  it('debe eliminar un paquete existente de forma reactiva', async () => {
    const packagesBefore = packageService.getSnapshot();
    const target = packagesBefore[0];
    const initialCount = packagesBefore.length;

    await packageService.deletePackage(target.id);

    const packagesAfter = packageService.getSnapshot();
    expect(packagesAfter.length).toBe(initialCount - 1);
    expect(packagesAfter.some((p) => p.id === target.id)).toBe(false);
  });
});
