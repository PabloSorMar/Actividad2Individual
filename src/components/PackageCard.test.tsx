import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { describe, it, expect, vi, beforeAll } from 'vitest';
import { setupIonicReact } from '@ionic/react';
import { PackageCard } from './PackageCard';
import { WarehousePackage } from '../models/package.model';

beforeAll(() => {
  setupIonicReact();
});

const samplePackage: WarehousePackage = {
  id: 'test-uuid-1234',
  trackingCode: 'LTK-5555-ES',
  destinationHub: 'Hub Central Madrid (Getafe)',
  weightKg: 4.5,
  priority: 'CRITICAL',
  status: 'IN_TRANSIT',
  timestamp: new Date('2026-11-26T10:00:00Z')
};

describe('PackageCard Component (Task 3)', () => {
  it('renderiza correctamente los datos recibidos mediante props (@Input)', () => {
    render(<PackageCard packageItem={samplePackage} />);

    expect(screen.getByText('LTK-5555-ES')).toBeDefined();
    expect(screen.getByText('Hub Central Madrid (Getafe)')).toBeDefined();
    expect(screen.getByText('4.50 kg')).toBeDefined();
    expect(screen.getByText('CRÍTICO')).toBeDefined();
    expect(screen.getByText('En Tránsito')).toBeDefined();
  });

  it('emite el evento statusChange con newStatus="INSPECTED" al pulsar el botón de inspeccionar', () => {
    const handleStatusChange = vi.fn();
    render(<PackageCard packageItem={samplePackage} onStatusChange={handleStatusChange} />);

    const inspectButton = screen.getByText('Inspeccionar');
    fireEvent.click(inspectButton);

    expect(handleStatusChange).toHaveBeenCalledTimes(1);
    expect(handleStatusChange).toHaveBeenCalledWith({
      id: 'test-uuid-1234',
      newStatus: 'INSPECTED'
    });
  });

  it('emite el evento statusChange con newStatus="REJECTED" al pulsar el botón de rechazar', () => {
    const handleStatusChange = vi.fn();
    render(<PackageCard packageItem={samplePackage} onStatusChange={handleStatusChange} />);

    const rejectButton = screen.getByText('Rechazar');
    fireEvent.click(rejectButton);

    expect(handleStatusChange).toHaveBeenCalledTimes(1);
    expect(handleStatusChange).toHaveBeenCalledWith({
      id: 'test-uuid-1234',
      newStatus: 'REJECTED'
    });
  });
});
