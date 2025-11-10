import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ClienteForm from '@/components/clientes/ClienteForm';
import { ClienteFormData } from '@/types/cliente.types';

describe('ClienteForm', () => {
  const mockOnSubmit = vi.fn();
  const mockOnCancel = vi.fn();

  const initialData: ClienteFormData = {
    nombres: 'Juan',
    apellidos: 'Perez',
    fechaNacimiento: '1990-01-01',
    cuit: '20111111112',
    domicilio: 'Calle Falsa 123',
    telefonoCelular: '1145678900',
    email: 'juan.perez@example.com',
  };

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('debe renderizar todos los campos del formulario', () => {
    render(
      <ClienteForm
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
        isLoading={false}
      />
    );

    expect(screen.getByLabelText(/nombres/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/apellidos/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/fecha de nacimiento/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/cuit/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/domicilio/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/tel.fono celular/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
  });

  it('debe mostrar datos iniciales cuando se proporcionan', () => {
    render(
      <ClienteForm
        initialData={initialData}
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
        isLoading={false}
      />
    );

    expect(screen.getByDisplayValue('Juan')).toBeInTheDocument();
    expect(screen.getByDisplayValue('Perez')).toBeInTheDocument();
    expect(screen.getByDisplayValue('20111111112')).toBeInTheDocument();
    expect(screen.getByDisplayValue('juan.perez@example.com')).toBeInTheDocument();
  });

  it('debe mostrar errores de validación cuando los campos están vacíos', async () => {
    render(
      <ClienteForm
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
        isLoading={false}
      />
    );

    const submitButton = screen.getByRole('button', { name: /guardar/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/nombres es requerido/i)).toBeInTheDocument();
      expect(screen.getByText(/apellidos es requerido/i)).toBeInTheDocument();
    });

    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it('debe validar formato de email', async () => {
    const user = userEvent.setup();
    render(
      <ClienteForm
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
        isLoading={false}
      />
    );

    const emailInput = screen.getByLabelText(/email/i);
    await user.type(emailInput, 'email-invalido');

    const submitButton = screen.getByRole('button', { name: /guardar/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(screen.getByText(/email inválido/i)).toBeInTheDocument();
    });

    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it('debe validar longitud de CUIT', async () => {
    const user = userEvent.setup();
    render(
      <ClienteForm
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
        isLoading={false}
      />
    );

    const cuitInput = screen.getByLabelText(/cuit/i);
    await user.type(cuitInput, '123456789');

    const submitButton = screen.getByRole('button', { name: /guardar/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(
        screen.getByText(/cuit debe tener exactamente 11 dígitos/i)
      ).toBeInTheDocument();
    });

    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it('debe llamar a onSubmit con datos válidos', async () => {
    const user = userEvent.setup();
    render(
      <ClienteForm
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
        isLoading={false}
      />
    );

    await user.type(screen.getByLabelText(/nombres/i), 'Juan');
    await user.type(screen.getByLabelText(/apellidos/i), 'Perez');
    await user.type(
      screen.getByLabelText(/fecha de nacimiento/i),
      '1990-01-01'
    );
    await user.type(screen.getByLabelText(/cuit/i), '20111111112');
    await user.type(screen.getByLabelText(/domicilio/i), 'Calle Falsa 123');
    await user.type(screen.getByLabelText(/tel.fono celular/i), '1145678900');
    await user.type(
      screen.getByLabelText(/email/i),
      'juan.perez@example.com'
    );

    const submitButton = screen.getByRole('button', { name: /guardar/i });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockOnSubmit).toHaveBeenCalledWith({
        nombres: 'Juan',
        apellidos: 'Perez',
        fechaNacimiento: '1990-01-01',
        cuit: '20111111112',
        domicilio: 'Calle Falsa 123',
        telefonoCelular: '1145678900',
        email: 'juan.perez@example.com',
      });
    });
  });

  it('debe llamar a onCancel cuando se hace click en cancelar', () => {
    render(
      <ClienteForm
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
        isLoading={false}
      />
    );

    const cancelButton = screen.getByRole('button', { name: /cancelar/i });
    fireEvent.click(cancelButton);

    expect(mockOnCancel).toHaveBeenCalledTimes(1);
    expect(mockOnSubmit).not.toHaveBeenCalled();
  });

  it('debe deshabilitar el botón cuando isLoading es true', () => {
    render(
      <ClienteForm
        onSubmit={mockOnSubmit}
        onCancel={mockOnCancel}
        isLoading={true}
      />
    );

    const submitButton = screen.getByRole('button', { name: /guardando/i });
    expect(submitButton).toBeDisabled();
  });
});
