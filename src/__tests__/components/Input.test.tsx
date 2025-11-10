import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Input from '@/components/common/Input';

describe('Input', () => {
  it('debe renderizar con label', () => {
    render(<Input label="Test Label" />);
    expect(screen.getByLabelText('Test Label')).toBeInTheDocument();
  });

  it('debe mostrar mensaje de error cuando se proporciona', () => {
    render(<Input label="Test" error="Este campo es requerido" />);
    expect(screen.getByText('Este campo es requerido')).toBeInTheDocument();
  });

  it('debe aplicar estilos de error cuando hay un error', () => {
    render(<Input label="Test" error="Error message" />);
    const input = screen.getByLabelText('Test');
    expect(input).toHaveClass('border-red-500', 'focus:ring-red-500');
  });

  it('debe llamar a onChange cuando el valor cambia', async () => {
    const handleChange = vi.fn();
    const user = userEvent.setup();
    render(<Input label="Test" onChange={handleChange} />);

    const input = screen.getByLabelText('Test');
    await user.type(input, 'test value');

    expect(handleChange).toHaveBeenCalled();
  });

  it('debe aceptar diferentes tipos de input', () => {
    const { rerender } = render(<Input label="Email" type="email" />);
    expect(screen.getByLabelText('Email')).toHaveAttribute('type', 'email');

    rerender(<Input label="Password" type="password" />);
    expect(screen.getByLabelText('Password')).toHaveAttribute(
      'type',
      'password'
    );

    rerender(<Input label="Date" type="date" />);
    expect(screen.getByLabelText('Date')).toHaveAttribute('type', 'date');
  });

  it('debe estar deshabilitado cuando disabled es true', () => {
    render(<Input label="Test" disabled />);
    const input = screen.getByLabelText('Test');
    expect(input).toBeDisabled();
  });

  it('debe mostrar placeholder', () => {
    render(<Input label="Test" placeholder="Enter text here" />);
    expect(screen.getByPlaceholderText('Enter text here')).toBeInTheDocument();
  });

  it('debe aceptar valor inicial', () => {
    render(<Input label="Test" value="initial value" readOnly />);
    const input = screen.getByLabelText('Test') as HTMLInputElement;
    expect(input.value).toBe('initial value');
  });

  it('debe ser requerido cuando required es true', () => {
    render(<Input label="Test" required />);
    const input = screen.getByLabelText('Test');
    expect(input).toBeRequired();
  });

  it('debe aplicar clases personalizadas', () => {
    render(<Input label="Test" className="custom-class" />);
    const input = screen.getByLabelText('Test');
    expect(input).toHaveClass('custom-class');
  });

  it('debe tener comportamiento de texto por defecto', () => {
    render(<Input label="Test" />);
    const input = screen.getByLabelText('Test');
    expect(input).toHaveAttribute('type', 'text');
  });

  it('debe actualizar el valor correctamente', async () => {
    const user = userEvent.setup();
    render(<Input label="Test" />);

    const input = screen.getByLabelText('Test') as HTMLInputElement;
    await user.type(input, 'new value');

    expect(input.value).toBe('new value');
  });

  it('debe mostrar asterisco cuando es requerido y se muestra el label', () => {
    const { container } = render(<Input label="Test Field" required />);
    // El asterisco rojo debería estar presente
    const label = container.querySelector('label');
    expect(label?.textContent).toContain('*');
  });
});
