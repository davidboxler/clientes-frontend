import React, { useState } from 'react';
import { Cliente } from '@/types/cliente.types';
import ClienteCard from './ClienteCard';
import DeleteClienteModal from './DeleteClienteModal';

interface ClientesListProps {
  clientes: Cliente[];
  onDelete: (id: number) => Promise<void>;
}

const ClientesList: React.FC<ClientesListProps> = ({ clientes, onDelete }) => {
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [selectedCliente, setSelectedCliente] = useState<Cliente | null>(null);

  const handleDeleteClick = (cliente: Cliente) => {
    setSelectedCliente(cliente);
    setDeleteModalOpen(true);
  };

  const handleConfirmDelete = async () => {
    if (selectedCliente) {
      await onDelete(selectedCliente.id);
      setDeleteModalOpen(false);
      setSelectedCliente(null);
    }
  };

  const handleCancelDelete = () => {
    setDeleteModalOpen(false);
    setSelectedCliente(null);
  };

  if (clientes.length === 0) {
    return (
      <div className="text-center py-12">
        <svg
          className="mx-auto h-12 w-12 text-gray-400"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
          />
        </svg>
        <h3 className="mt-2 text-sm font-semibold text-gray-900">No hay clientes</h3>
        <p className="mt-1 text-sm text-gray-500">
          Comienza agregando un nuevo cliente.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {clientes.map((cliente) => (
          <ClienteCard
            key={cliente.id}
            cliente={cliente}
            onDelete={() => handleDeleteClick(cliente)}
          />
        ))}
      </div>

      <DeleteClienteModal
        isOpen={deleteModalOpen}
        cliente={selectedCliente}
        onConfirm={handleConfirmDelete}
        onCancel={handleCancelDelete}
      />
    </>
  );
};

export default ClientesList;
