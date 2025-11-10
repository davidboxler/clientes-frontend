import { describe, it, expect } from 'vitest';
import { formatDate, formatCuit, formatPhone } from '@/utils/formatters';

describe('Formatters', () => {
  describe('formatDate', () => {
    it('debe formatear fecha en formato ISO a DD/MM/YYYY', () => {
      expect(formatDate('1990-01-01')).toBe('01/01/1990');
      expect(formatDate('2024-12-25')).toBe('25/12/2024');
      expect(formatDate('2000-06-15')).toBe('15/06/2000');
    });

    it('debe manejar fechas con timestamp', () => {
      expect(formatDate('2024-01-01T10:30:00')).toBe('01/01/2024');
      expect(formatDate('2024-01-01T00:00:00Z')).toBe('01/01/2024');
    });

    it('debe retornar string vacío para fechas inválidas', () => {
      expect(formatDate('')).toBe('');
      expect(formatDate('invalid-date')).toBe('');
    });

    it('debe manejar fechas con un solo dígito', () => {
      expect(formatDate('2024-01-05')).toBe('05/01/2024');
      expect(formatDate('2024-09-01')).toBe('01/09/2024');
    });
  });

  describe('formatCuit', () => {
    it('debe formatear CUIT con guiones (XX-XXXXXXXX-X)', () => {
      expect(formatCuit('20111111112')).toBe('20-11111111-2');
      expect(formatCuit('20222222223')).toBe('20-22222222-3');
      expect(formatCuit('27345678901')).toBe('27-34567890-1');
    });

    it('debe retornar el valor original si no tiene 11 caracteres', () => {
      expect(formatCuit('123')).toBe('123');
      expect(formatCuit('123456789012')).toBe('123456789012');
      expect(formatCuit('')).toBe('');
    });

    it('debe manejar CUIT con espacios o guiones existentes', () => {
      expect(formatCuit('20-11111111-2')).toBe('20-11111111-2');
      expect(formatCuit('20 11111111 2')).toBe('20 11111111 2');
    });
  });

  describe('formatPhone', () => {
    it('debe formatear teléfonos argentinos (XXXX-XXXX)', () => {
      expect(formatPhone('1145678900')).toBe('114567-8900');
    });

    it('debe manejar números con código de país', () => {
      expect(formatPhone('+5491145678900')).toBe('+549-114567-8900');
    });

    it('debe retornar el valor original para números cortos', () => {
      expect(formatPhone('123')).toBe('123');
      expect(formatPhone('12345')).toBe('12345');
    });

    it('debe retornar string vacío para entradas vacías', () => {
      expect(formatPhone('')).toBe('');
    });

    it('debe manejar números ya formateados', () => {
      expect(formatPhone('114567-8900')).toBe('114567-8900');
      expect(formatPhone('+54 11 4567-8900')).toBe('+54 11 4567-8900');
    });

    it('debe formatear números de 10 dígitos', () => {
      expect(formatPhone('1145678900')).toBe('114567-8900');
      expect(formatPhone('2214567890')).toBe('221456-7890');
    });
  });

  describe('edge cases', () => {
    it('formatDate debe manejar null/undefined', () => {
      expect(formatDate(null as any)).toBe('');
      expect(formatDate(undefined as any)).toBe('');
    });

    it('formatCuit debe manejar null/undefined', () => {
      expect(formatCuit(null as any)).toBe('');
      expect(formatCuit(undefined as any)).toBe('');
    });

    it('formatPhone debe manejar null/undefined', () => {
      expect(formatPhone(null as any)).toBe('');
      expect(formatPhone(undefined as any)).toBe('');
    });
  });
});
