import { describe, it, expect, beforeEach } from 'vitest';
import { packageService } from './package.service';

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
});
