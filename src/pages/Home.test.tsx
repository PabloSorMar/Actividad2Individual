import { render, screen, fireEvent } from '@testing-library/react';
import React from 'react';
import { describe, it, expect, beforeAll } from 'vitest';
import { setupIonicReact } from '@ionic/react';
import Home from './Home';

beforeAll(() => {
  setupIonicReact();
});

describe('Home Page (Task 2 & User Enhancements)', () => {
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

  it('permite alternar entre formato de vista en lista y cuadrícula', () => {
    render(<Home />);
    const toggleViewBtn = screen.getByTitle(/Vista Cuadrícula/i);
    expect(toggleViewBtn).toBeDefined();

    // Cambiar a cuadrícula
    fireEvent.click(toggleViewBtn);
    expect(screen.getByTitle(/Vista Lista/i)).toBeDefined();
  });

  it('permite alternar entre modo claro y oscuro', () => {
    render(<Home />);
    const themeBtn = screen.getByTitle(/Modo (Claro|Oscuro)/i);
    expect(themeBtn).toBeDefined();

    // Alternar tema
    fireEvent.click(themeBtn);
    expect(themeBtn).toBeDefined();
  });

  it('permite filtrar interactivamente mediante los botones de métricas de estado', () => {
    render(<Home />);
    const transitBtn = screen.getByRole('button', { name: /Filtrar paquetes en tránsito/i });
    expect(transitBtn).toBeDefined();

    fireEvent.click(transitBtn);
    expect(transitBtn.classList.contains('active-filter')).toBe(true);
  });

  it('renderiza el botón de añadir paquete en la cabecera', () => {
    render(<Home />);
    const addBtn = screen.getByText('Añadir Paquete');
    expect(addBtn).toBeDefined();
  });
});
