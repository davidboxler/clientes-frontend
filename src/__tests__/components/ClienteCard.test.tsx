import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import ClienteCard from '@/components/clientes/ClienteCard';
import { Cliente } from '@/types/cliente.types';

const mockCliente: Cliente = {
  id: 1,
  nombres: 'Juan',
  apellidos: 'Perez',
  fechaNacimiento: '1990-01-01',
  cuit: '20111111112',
  domicilio: 'Calle Falsa 123',
  telefonoCelular: '1145678900',
  email: 'juan.perez@example.com',
  fechaCreacion: '2024-01-01T10:00:00',
  fechaActualizacion: '2024-01-01T10:00:00',
};

const renderWithRouter = (component: React.ReactElement) => {
  return render(<BrowserRouter>{component}</BrowserRouter>);
};

describe('ClienteCard', () => {
  const mockOnDelete = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('debe renderizar todos los datos del cliente', () => {
    renderWithRouter(
      <ClienteCard cliente={mockCliente} onDelete={mockOnDelete} />
    );

    expect(screen.getByText('Juan Perez')).toBeInTheDocument();
    expect(screen.getByText('20111111112')).toBeInTheDocument();
    expect(screen.getByText('juan.perez@example.com')).toBeInTheDocument();
    expect(screen.getByText('1145678900')).toBeInTheDocument();
    expect(screen.getByText('Calle Falsa 123')).toBeInTheDocument();
  });

  it('debe formatear la fecha de nacimiento correctamente', () => {
    renderWithRouter(
      <ClienteCard cliente={mockCliente} onDelete={mockOnDelete} />
    );

    // La fecha 1990-01-01 debería mostrarse como 01/01/1990
    expect(screen.getByText(/01\/01\/1990/)).toBeInTheDocument();
  });

  it('debe tener un enlace para editar el cliente', () => {
    renderWithRouter(
      <ClienteCard cliente={mockCliente} onDelete={mockOnDelete} />
    );

    const editLink = screen.getByRole('link', { name: /editar/i });
    expect(editLink).toHaveAttribute('href', '/clientes/editar/1');
  });

  it('debe llamar a onDelete cuando se hace click en eliminar', () => {
    renderWithRouter(
      <ClienteCard cliente={mockCliente} onDelete={mockOnDelete} />
    );

    const deleteButton = screen.getByRole('button', { name: /eliminar/i });
    fireEvent.click(deleteButton);

    expect(mockOnDelete).toHaveBeenCalledWith(1);
  });

  it('debe mostrar iconos para email y teléfono', () => {
    const { container } = renderWithRouter(
      <ClienteCard cliente={mockCliente} onDelete={mockOnDelete} />
    );

    // Verificar que los iconos estén presentes (lucide-react los renderiza como SVGs)
    const icons = container.querySelectorAll('svg');
    expect(icons.length).toBeGreaterThan(0);
  });
});
