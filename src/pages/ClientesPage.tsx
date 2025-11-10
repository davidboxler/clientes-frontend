import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Plus } from 'lucide-react';
import { useClientesContext } from '@/context/ClientesContext';
import ClientesList from '@/components/clientes/ClientesList';
import SearchBar from '@/components/common/SearchBar';
import Pagination from '@/components/common/Pagination';
import Button from '@/components/common/Button';
import { LoadingSpinner } from '@/hoc/withLoading';

const ClientesPage: React.FC = () => {
  const {
    clientes,
    isLoading,
    totalPages,
    currentPage,
    totalElements,
    fetchClientes,
    searchClientes,
    deleteCliente,
  } = useClientesContext();

  const [searchTerm, setSearchTerm] = useState('');
  const [pageSize] = useState(10);
  const [sortBy] = useState('apellidos');
  const [sortDir] = useState<'asc' | 'desc'>('asc');

  useEffect(() => {
    if (searchTerm) {
      searchClientes(searchTerm, {
        page: currentPage,
        size: pageSize,
        sortBy,
        sortDir,
      });
    } else {
      fetchClientes({
        page: currentPage,
        size: pageSize,
        sortBy,
        sortDir,
      });
    }
  }, []);

  const handleSearch = useCallback(
    (term: string) => {
      setSearchTerm(term);
      if (term.trim()) {
        searchClientes(term, {
          page: 0,
          size: pageSize,
          sortBy,
          sortDir,
        });
      } else {
        fetchClientes({
          page: 0,
          size: pageSize,
          sortBy,
          sortDir,
        });
      }
    },
    [fetchClientes, searchClientes, pageSize, sortBy, sortDir]
  );

  const handlePageChange = useCallback(
    (page: number) => {
      if (searchTerm.trim()) {
        searchClientes(searchTerm, {
          page,
          size: pageSize,
          sortBy,
          sortDir,
        });
      } else {
        fetchClientes({
          page,
          size: pageSize,
          sortBy,
          sortDir,
        });
      }
    },
    [fetchClientes, searchClientes, searchTerm, pageSize, sortBy, sortDir]
  );

  const handleDelete = async (id: number) => {
    await deleteCliente(id);
    // Recargar la lista después de eliminar
    if (searchTerm.trim()) {
      await searchClientes(searchTerm, {
        page: currentPage,
        size: pageSize,
        sortBy,
        sortDir,
      });
    } else {
      await fetchClientes({
        page: currentPage,
        size: pageSize,
        sortBy,
        sortDir,
      });
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="sm:flex sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Clientes</h1>
          <p className="mt-1 text-sm text-gray-500">
            Gestiona tus clientes y su información
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Link to="/clientes/nuevo">
            <Button variant="primary">
              <Plus className="h-5 w-5 mr-2" />
              Nuevo Cliente
            </Button>
          </Link>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white p-4 rounded-lg shadow">
        <SearchBar
          onSearch={handleSearch}
          placeholder="Buscar por nombres, apellidos o CUIT..."
        />
      </div>

      {/* Content */}
      <div className="bg-white rounded-lg shadow">
        <div className="p-6">
          {isLoading ? (
            <div className="py-12">
              <LoadingSpinner size="lg" />
            </div>
          ) : (
            <ClientesList clientes={clientes} onDelete={handleDelete} />
          )}
        </div>

        {/* Pagination */}
        {totalElements > 0 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            totalElements={totalElements}
            pageSize={pageSize}
            onPageChange={handlePageChange}
          />
        )}
      </div>
    </div>
  );
};

export default ClientesPage;
