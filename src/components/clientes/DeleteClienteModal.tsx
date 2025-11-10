import React, { useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import { Cliente } from '@/types/cliente.types';
import Modal from '../common/Modal';
import Button from '../common/Button';

interface DeleteClienteModalProps {
  isOpen: boolean;
  cliente: Cliente | null;
  onConfirm: () => Promise<void>;
  onCancel: () => void;
}

const DeleteClienteModal: React.FC<DeleteClienteModalProps> = ({
  isOpen,
  cliente,
  onConfirm,
  onCancel,
}) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleConfirm = async () => {
    setIsDeleting(true);
    try {
      await onConfirm();
    } finally {
      setIsDeleting(false);
    }
  };

  if (!cliente) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onCancel}
      title="Eliminar Cliente"
      size="sm"
      footer={
        <div className="flex justify-end space-x-3">
          <Button
            variant="secondary"
            onClick={onCancel}
            disabled={isDeleting}
          >
            Cancelar
          </Button>
          <Button
            variant="danger"
            onClick={handleConfirm}
            isLoading={isDeleting}
          >
            Eliminar
          </Button>
        </div>
      }
    >
      <div className="sm:flex sm:items-start">
        <div className="mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-red-100 sm:mx-0 sm:h-10 sm:w-10">
          <AlertTriangle className="h-6 w-6 text-red-600" />
        </div>
        <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
          <div className="mt-2">
            <p className="text-sm text-gray-500">
              ¿Estás seguro de que deseas eliminar a{' '}
              <span className="font-semibold text-gray-900">
                {cliente.nombres} {cliente.apellidos}
              </span>
              ? Esta acción no se puede deshacer.
            </p>
            <div className="mt-3 text-xs text-gray-400">
              <p>CUIT: {cliente.cuit}</p>
              <p>Email: {cliente.email}</p>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default DeleteClienteModal;
