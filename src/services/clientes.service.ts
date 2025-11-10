import { api } from './api.service';
import { Cliente, ClienteFormData, ClienteFilters, PageResponse } from '@/types/cliente.types';

class ClientesService {
  private readonly BASE_PATH = '/clientes';

  /**
   * Obtiene todos los clientes con paginación y filtros
   */
  async getAll(filters: ClienteFilters = {}): Promise<PageResponse<Cliente>> {
    const params = {
      page: filters.page || 0,
      size: filters.size || 10,
      sortBy: filters.sortBy || 'id',
      sortDir: filters.sortDir || 'asc',
    };

    const response = await api.get<PageResponse<Cliente>>(this.BASE_PATH, { params });
    return response.data;
  }

  /**
   * Busca clientes por término de búsqueda
   */
  async search(searchTerm: string, filters: ClienteFilters = {}): Promise<PageResponse<Cliente>> {
    const params = {
      q: searchTerm,
      page: filters.page || 0,
      size: filters.size || 10,
      sortBy: filters.sortBy || 'apellidos',
      sortDir: filters.sortDir || 'asc',
    };

    const response = await api.get<PageResponse<Cliente>>(`${this.BASE_PATH}/search`, { params });
    return response.data;
  }

  /**
   * Obtiene un cliente por ID
   */
  async getById(id: number): Promise<Cliente> {
    const response = await api.get<Cliente>(`${this.BASE_PATH}/${id}`);
    return response.data;
  }

  /**
   * Crea un nuevo cliente
   */
  async create(data: ClienteFormData): Promise<Cliente> {
    const response = await api.post<Cliente>(this.BASE_PATH, data);
    return response.data;
  }

  /**
   * Actualiza un cliente existente
   */
  async update(id: number, data: ClienteFormData): Promise<Cliente> {
    const response = await api.put<Cliente>(`${this.BASE_PATH}/${id}`, data);
    return response.data;
  }

  /**
   * Elimina un cliente
   */
  async delete(id: number): Promise<void> {
    await api.delete(`${this.BASE_PATH}/${id}`);
  }
}

export const clientesService = new ClientesService();
