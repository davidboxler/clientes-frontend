/**
 * Validadores personalizados para formularios
 */

export const validators = {
  /**
   * Valida que un campo no esté vacío
   */
  required: (value: string) => {
    return value.trim().length > 0 || 'Este campo es obligatorio';
  },

  /**
   * Valida formato de email
   */
  email: (value: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value) || 'Email inválido';
  },

  /**
   * Valida CUIT argentino (11 dígitos con checksum)
   */
  cuit: (value: string) => {
    // Validar formato: exactamente 11 dígitos
    if (!/^\d{11}$/.test(value)) {
      return 'El CUIT debe tener exactamente 11 dígitos';
    }

    // Validar checksum
    const multiplicadores = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2];
    let suma = 0;

    for (let i = 0; i < 10; i++) {
      suma += parseInt(value[i]) * multiplicadores[i];
    }

    let verificador = 11 - (suma % 11);
    if (verificador === 11) verificador = 0;
    if (verificador === 10) verificador = 9;

    const digitoVerificador = parseInt(value[10]);

    return verificador === digitoVerificador || 'CUIT inválido (dígito verificador incorrecto)';
  },

  /**
   * Valida formato de teléfono
   */
  telefono: (value: string) => {
    const telefonoRegex = /^[0-9+\-\s()]{8,20}$/;
    return telefonoRegex.test(value) || 'Formato de teléfono inválido';
  },

  /**
   * Valida que la fecha no sea futura
   */
  fechaPasada: (value: string) => {
    const fecha = new Date(value);
    const hoy = new Date();
    hoy.setHours(0, 0, 0, 0);
    return fecha <= hoy || 'La fecha no puede ser futura';
  },

  /**
   * Valida longitud mínima
   */
  minLength: (min: number) => (value: string) => {
    return value.length >= min || `Debe tener al menos ${min} caracteres`;
  },

  /**
   * Valida longitud máxima
   */
  maxLength: (max: number) => (value: string) => {
    return value.length <= max || `No debe exceder ${max} caracteres`;
  },
};

/**
 * Genera un CUIT válido para pruebas (solo para desarrollo)
 */
export const generateValidCuit = (): string => {
  const base = '20' + Math.floor(Math.random() * 100000000).toString().padStart(8, '0');
  const multiplicadores = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2];
  let suma = 0;

  for (let i = 0; i < 10; i++) {
    suma += parseInt(base[i]) * multiplicadores[i];
  }

  let verificador = 11 - (suma % 11);
  if (verificador === 11) verificador = 0;
  if (verificador === 10) verificador = 9;

  return base + verificador;
};
