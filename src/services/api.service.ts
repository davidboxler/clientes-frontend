import axios, { AxiosError, AxiosInstance } from 'axios';
import { ErrorResponse } from '@/types/cliente.types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1';

class ApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: API_URL,
      headers: {
        'Content-Type': 'application/json',
      },
      timeout: 10000,
    });

    this.setupInterceptors();
  }

  private setupInterceptors() {
    // Request interceptor
    this.api.interceptors.request.use(
      (config) => {
        console.log(`📤 ${config.method?.toUpperCase()} ${config.url}`);
        return config;
      },
      (error) => {
        console.error('❌ Request error:', error);
        return Promise.reject(error);
      }
    );

    // Response interceptor
    this.api.interceptors.response.use(
      (response) => {
        console.log(`📥 ${response.status} ${response.config.url}`);
        return response;
      },
      (error: AxiosError<ErrorResponse>) => {
        console.error('❌ Response error:', error.response?.data || error.message);
        return Promise.reject(this.handleError(error));
      }
    );
  }

  private handleError(error: AxiosError<ErrorResponse>): Error {
    if (error.response) {
      const errorData = error.response.data;

      if (errorData.fieldErrors && errorData.fieldErrors.length > 0) {
        const fieldMessages = errorData.fieldErrors
          .map(fe => `${fe.field}: ${fe.message}`)
          .join(', ');
        return new Error(fieldMessages);
      }

      return new Error(errorData.message || 'Error en la petición');
    }

    if (error.request) {
      return new Error('No se pudo conectar con el servidor. Verifica que esté corriendo en http://localhost:8080');
    }

    return new Error(error.message || 'Error desconocido');
  }

  public getApi(): AxiosInstance {
    return this.api;
  }
}

export const apiService = new ApiService();
export const api = apiService.getApi();
