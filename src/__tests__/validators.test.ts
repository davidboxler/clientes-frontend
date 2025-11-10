import { describe, it, expect } from 'vitest';
import { validators, generateValidCuit } from '@/utils/validators';

describe('Validadores', () => {
  describe('required', () => {
    it('debe pasar con texto válido', () => {
      expect(validators.required('texto')).toBe(true);
    });

    it('debe fallar con string vacío', () => {
      expect(validators.required('')).not.toBe(true);
    });

    it('debe fallar con solo espacios', () => {
      expect(validators.required('   ')).not.toBe(true);
    });
  });

  describe('email', () => {
    it('debe pasar con email válido', () => {
      expect(validators.email('test@example.com')).toBe(true);
    });

    it('debe fallar con email inválido', () => {
      expect(validators.email('email-invalido')).not.toBe(true);
      expect(validators.email('test@')).not.toBe(true);
      expect(validators.email('@example.com')).not.toBe(true);
    });
  });

  describe('cuit', () => {
    it('debe pasar con CUIT válido', () => {
      expect(validators.cuit('20111111112')).toBe(true);
      expect(validators.cuit('20222222223')).toBe(true);
      expect(validators.cuit('20333333334')).toBe(true);
    });

    it('debe fallar con CUIT de longitud incorrecta', () => {
      expect(validators.cuit('2011111111')).not.toBe(true);
      expect(validators.cuit('201111111122')).not.toBe(true);
    });

    it('debe fallar con CUIT con checksum incorrecto', () => {
      expect(validators.cuit('20111111119')).not.toBe(true);
    });

    it('debe fallar con caracteres no numéricos', () => {
      expect(validators.cuit('20-1111111-2')).not.toBe(true);
      expect(validators.cuit('20A11111112')).not.toBe(true);
    });
  });

  describe('telefono', () => {
    it('debe pasar con teléfonos válidos', () => {
      expect(validators.telefono('+54 11 1234-5678')).toBe(true);
      expect(validators.telefono('1145678900')).toBe(true);
      expect(validators.telefono('+5491145678900')).toBe(true);
    });

    it('debe fallar con formato inválido', () => {
      expect(validators.telefono('abc')).not.toBe(true);
      expect(validators.telefono('123')).not.toBe(true);
    });
  });

  describe('fechaPasada', () => {
    it('debe pasar con fecha pasada', () => {
      expect(validators.fechaPasada('1990-01-01')).toBe(true);
    });

    it('debe pasar con fecha de hoy', () => {
      const hoy = new Date().toISOString().split('T')[0];
      expect(validators.fechaPasada(hoy)).toBe(true);
    });

    it('debe fallar con fecha futura', () => {
      const futuro = new Date();
      futuro.setFullYear(futuro.getFullYear() + 1);
      const fechaFutura = futuro.toISOString().split('T')[0];
      expect(validators.fechaPasada(fechaFutura)).not.toBe(true);
    });
  });

  describe('generateValidCuit', () => {
    it('debe generar un CUIT válido', () => {
      const cuit = generateValidCuit();
      expect(cuit).toHaveLength(11);
      expect(validators.cuit(cuit)).toBe(true);
    });

    it('debe generar CUITs únicos', () => {
      const cuit1 = generateValidCuit();
      const cuit2 = generateValidCuit();
      // Nota: Hay una probabilidad muy baja de que sean iguales
      expect(cuit1).not.toBe(cuit2);
    });
  });
});
