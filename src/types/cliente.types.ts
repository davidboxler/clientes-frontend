// Tipos para el dominio de Cliente

export interface Cliente {
  id: number;
  nombres: string;
  apellidos: string;
  fechaNacimiento: string; // ISO 8601 format
  cuit: string;
  domicilio: string;
  telefonoCelular: string;
  email: string;
  fechaCreacion?: string;
  fechaActualizacion?: string;
}

export interface ClienteFormData {
  nombres: string;
  apellidos: string;
  fechaNacimiento: string;
  cuit: string;
  domicilio: string;
  telefonoCelular: string;
  email: string;
}

export interface PageResponse<T> {
  content: T[];
  pageNumber: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
  last: boolean;
  first: boolean;
  empty: boolean;
}

export interface ErrorResponse {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
  fieldErrors?: FieldError[];
}

export interface FieldError {
  field: string;
  message: string;
  rejectedValue: any;
}

export interface ClienteFilters {
  searchTerm?: string;
  page?: number;
  size?: number;
  sortBy?: string;
  sortDir?: 'asc' | 'desc';
}
