/**
 * Utilidades para formateo de datos
 */

/**
 * Formatea un CUIT al formato XX-XXXXXXXX-X
 */
export const formatCuit = (cuit: string): string => {
  if (!cuit || cuit.length !== 11) return cuit;
  return `${cuit.slice(0, 2)}-${cuit.slice(2, 10)}-${cuit.slice(10)}`;
};

/**
 * Formatea una fecha ISO a formato local
 */
export const formatDate = (dateString: string): string => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleDateString('es-AR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  });
};

/**
 * Formatea una fecha y hora ISO a formato local
 */
export const formatDateTime = (dateString: string): string => {
  if (!dateString) return '';
  const date = new Date(dateString);
  return date.toLocaleString('es-AR', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Formatea un teléfono agregando espacios y guiones
 */
export const formatPhone = (phone: string): string => {
  // Esta es una función simple, se puede mejorar según el formato deseado
  return phone;
};

/**
 * Capitaliza la primera letra de cada palabra
 */
export const capitalize = (text: string): string => {
  return text
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

/**
 * Obtiene las iniciales de un nombre completo
 */
export const getInitials = (nombres: string, apellidos: string): string => {
  const firstInitial = nombres.charAt(0).toUpperCase();
  const lastInitial = apellidos.charAt(0).toUpperCase();
  return `${firstInitial}${lastInitial}`;
};
