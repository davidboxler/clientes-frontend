import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Cliente, ClienteFilters } from '@/types/cliente.types';
import { clientesService } from '@/services/clientes.service';
import toast from 'react-hot-toast';

interface ClientesContextType {
  clientes: Cliente[];
  selectedCliente: Cliente | null;
  isLoading: boolean;
  error: string | null;
  totalPages: number;
  currentPage: number;
  totalElements: number;

  // Actions
  fetchClientes: (filters?: ClienteFilters) => Promise<void>;
  searchClientes: (searchTerm: string, filters?: ClienteFilters) => Promise<void>;
  getCliente: (id: number) => Promise<Cliente>;
  createCliente: (data: any) => Promise<Cliente>;
  updateCliente: (id: number, data: any) => Promise<Cliente>;
  deleteCliente: (id: number) => Promise<void>;
  setSelectedCliente: (cliente: Cliente | null) => void;
  clearError: () => void;
}

const ClientesContext = createContext<ClientesContextType | undefined>(undefined);

interface ClientesProviderProps {
  children: ReactNode;
}

export const ClientesProvider: React.FC<ClientesProviderProps> = ({ children }) => {
  const [clientes, setClientes] = useState<Cliente[]>([]);
  const [selectedCliente, setSelectedCliente] = useState<Cliente | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState(0);
  const [currentPage, setCurrentPage] = useState(0);
  const [totalElements, setTotalElements] = useState(0);

  const fetchClientes = useCallback(async (filters: ClienteFilters = {}) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await clientesService.getAll(filters);
      setClientes(response.content);
      setTotalPages(response.totalPages);
      setCurrentPage(response.pageNumber);
      setTotalElements(response.totalElements);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al cargar clientes';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const searchClientes = useCallback(async (searchTerm: string, filters: ClienteFilters = {}) => {
    setIsLoading(true);
    setError(null);
    try {
      const response = await clientesService.search(searchTerm, filters);
      setClientes(response.content);
      setTotalPages(response.totalPages);
      setCurrentPage(response.pageNumber);
      setTotalElements(response.totalElements);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al buscar clientes';
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const getCliente = useCallback(async (id: number): Promise<Cliente> => {
    setIsLoading(true);
    setError(null);
    try {
      const cliente = await clientesService.getById(id);
      setSelectedCliente(cliente);
      return cliente;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al cargar cliente';
      setError(errorMessage);
      toast.error(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const createCliente = useCallback(async (data: any): Promise<Cliente> => {
    setIsLoading(true);
    setError(null);
    try {
      const newCliente = await clientesService.create(data);
      toast.success('Cliente creado exitosamente');
      return newCliente;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al crear cliente';
      setError(errorMessage);
      toast.error(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const updateCliente = useCallback(async (id: number, data: any): Promise<Cliente> => {
    setIsLoading(true);
    setError(null);
    try {
      const updatedCliente = await clientesService.update(id, data);
      toast.success('Cliente actualizado exitosamente');
      return updatedCliente;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al actualizar cliente';
      setError(errorMessage);
      toast.error(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const deleteCliente = useCallback(async (id: number): Promise<void> => {
    setIsLoading(true);
    setError(null);
    try {
      await clientesService.delete(id);
      setClientes(prev => prev.filter(c => c.id !== id));
      toast.success('Cliente eliminado exitosamente');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al eliminar cliente';
      setError(errorMessage);
      toast.error(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const value: ClientesContextType = {
    clientes,
    selectedCliente,
    isLoading,
    error,
    totalPages,
    currentPage,
    totalElements,
    fetchClientes,
    searchClientes,
    getCliente,
    createCliente,
    updateCliente,
    deleteCliente,
    setSelectedCliente,
    clearError,
  };

  return <ClientesContext.Provider value={value}>{children}</ClientesContext.Provider>;
};

export const useClientesContext = (): ClientesContextType => {
  const context = useContext(ClientesContext);
  if (!context) {
    throw new Error('useClientesContext must be used within ClientesProvider');
  }
  return context;
};
