import { render, screen } from '@testing-library/react';
import React from 'react';
import { describe, it, expect, beforeAll } from 'vitest';
import { setupIonicReact } from '@ionic/react';
import Home from './Home';

beforeAll(() => {
  setupIonicReact();
});

describe('Home Page (Task 2)', () => {
  it('renderiza la cabecera corporativa LogiTrack Express', () => {
    render(<Home />);
    expect(screen.getByText('LogiTrack Express')).toBeDefined();
  });

  it('renderiza la lista de paquetes con sus códigos de seguimiento', () => {
    render(<Home />);
    expect(screen.getByText('LTK-1092-ES')).toBeDefined();
    expect(screen.getByText('LTK-4821-ES')).toBeDefined();
    expect(screen.getByText('LTK-9345-ES')).toBeDefined();
  });

  it('renderiza la barra de métricas de cinta de paquetes', () => {
    render(<Home />);
    expect(screen.getByLabelText('Métricas de cinta de paquetes')).toBeDefined();
    expect(screen.getByText('Total:')).toBeDefined();
    expect(screen.getByText('Tránsito:')).toBeDefined();
  });
});
