import { describe, it, expect, vi, beforeEach } from 'vitest';
import axios from 'axios';
import { clientesService } from '@/services/clientes.service';
import { Cliente, ClienteFormData } from '@/types/cliente.types';

vi.mock('axios');
const mockedAxios = axios as any;

describe('ClientesService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('getAll', () => {
    it('debe obtener todos los clientes con paginación', async () => {
      const mockResponse = {
        data: {
          content: [
            {
              id: 1,
              nombres: 'Juan',
              apellidos: 'Perez',
              cuit: '20111111112',
            },
          ],
          pageNumber: 0,
          pageSize: 10,
          totalElements: 1,
          totalPages: 1,
        },
      };

      mockedAxios.get.mockResolvedValueOnce(mockResponse);

      const result = await clientesService.getAll({
        page: 0,
        size: 10,
        sortBy: 'apellidos',
        sortDir: 'asc',
      });

      expect(result).toEqual(mockResponse.data);
      expect(mockedAxios.get).toHaveBeenCalledWith('/api/v1/clientes', {
        params: {
          page: 0,
          size: 10,
          sortBy: 'apellidos',
          sortDir: 'asc',
        },
      });
    });
  });

  describe('search', () => {
    it('debe buscar clientes por término de búsqueda', async () => {
      const mockResponse = {
        data: {
          content: [
            {
              id: 1,
              nombres: 'Juan',
              apellidos: 'Perez',
              cuit: '20111111112',
            },
          ],
          pageNumber: 0,
          pageSize: 10,
          totalElements: 1,
          totalPages: 1,
        },
      };

      mockedAxios.get.mockResolvedValueOnce(mockResponse);

      const result = await clientesService.search('Juan', {
        page: 0,
        size: 10,
        sortBy: 'apellidos',
        sortDir: 'asc',
      });

      expect(result).toEqual(mockResponse.data);
      expect(mockedAxios.get).toHaveBeenCalledWith(
        '/api/v1/clientes/search',
        {
          params: {
            q: 'Juan',
            page: 0,
            size: 10,
            sortBy: 'apellidos',
            sortDir: 'asc',
          },
        }
      );
    });
  });

  describe('getById', () => {
    it('debe obtener un cliente por ID', async () => {
      const mockCliente: Cliente = {
        id: 1,
        nombres: 'Juan',
        apellidos: 'Perez',
        fechaNacimiento: '1990-01-01',
        cuit: '20111111112',
        domicilio: 'Calle Falsa 123',
        telefonoCelular: '1145678900',
        email: 'juan.perez@example.com',
      };

      mockedAxios.get.mockResolvedValueOnce({ data: mockCliente });

      const result = await clientesService.getById(1);

      expect(result).toEqual(mockCliente);
      expect(mockedAxios.get).toHaveBeenCalledWith('/api/v1/clientes/1');
    });
  });

  describe('create', () => {
    it('debe crear un nuevo cliente', async () => {
      const formData: ClienteFormData = {
        nombres: 'Juan',
        apellidos: 'Perez',
        fechaNacimiento: '1990-01-01',
        cuit: '20111111112',
        domicilio: 'Calle Falsa 123',
        telefonoCelular: '1145678900',
        email: 'juan.perez@example.com',
      };

      const mockCreatedCliente: Cliente = {
        id: 1,
        ...formData,
      };

      mockedAxios.post.mockResolvedValueOnce({ data: mockCreatedCliente });

      const result = await clientesService.create(formData);

      expect(result).toEqual(mockCreatedCliente);
      expect(mockedAxios.post).toHaveBeenCalledWith(
        '/api/v1/clientes',
        formData
      );
    });
  });

  describe('update', () => {
    it('debe actualizar un cliente existente', async () => {
      const formData: ClienteFormData = {
        nombres: 'Juan',
        apellidos: 'Perez',
        fechaNacimiento: '1990-01-01',
        cuit: '20111111112',
        domicilio: 'Calle Falsa 123',
        telefonoCelular: '1145678900',
        email: 'juan.perez@example.com',
      };

      const mockUpdatedCliente: Cliente = {
        id: 1,
        ...formData,
      };

      mockedAxios.put.mockResolvedValueOnce({ data: mockUpdatedCliente });

      const result = await clientesService.update(1, formData);

      expect(result).toEqual(mockUpdatedCliente);
      expect(mockedAxios.put).toHaveBeenCalledWith(
        '/api/v1/clientes/1',
        formData
      );
    });
  });

  describe('delete', () => {
    it('debe eliminar un cliente', async () => {
      mockedAxios.delete.mockResolvedValueOnce({ data: null });

      await clientesService.delete(1);

      expect(mockedAxios.delete).toHaveBeenCalledWith('/api/v1/clientes/1');
    });
  });

  describe('manejo de errores', () => {
    it('debe manejar errores de red', async () => {
      const errorMessage = 'Network Error';
      mockedAxios.get.mockRejectedValueOnce(new Error(errorMessage));

      await expect(
        clientesService.getAll({ page: 0, size: 10 })
      ).rejects.toThrow(errorMessage);
    });

    it('debe manejar errores de API', async () => {
      const errorResponse = {
        response: {
          data: {
            message: 'Cliente no encontrado',
          },
          status: 404,
        },
      };

      mockedAxios.get.mockRejectedValueOnce(errorResponse);

      await expect(clientesService.getById(999)).rejects.toEqual(
        errorResponse
      );
    });
  });
});
