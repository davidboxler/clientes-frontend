import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useClientesContext } from '@/context/ClientesContext';
import { ClienteFormData } from '@/types/cliente.types';
import ClienteForm from '@/components/clientes/ClienteForm';
import Button from '@/components/common/Button';

const CreateClientePage: React.FC = () => {
  const navigate = useNavigate();
  const { createCliente, isLoading } = useClientesContext();

  const handleSubmit = async (data: ClienteFormData) => {
    try {
      await createCliente(data);
      navigate('/clientes');
    } catch (error) {
      // El error ya se maneja en el context con toast
      console.error('Error al crear cliente:', error);
    }
  };

  const handleCancel = () => {
    navigate('/clientes');
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <Button
          variant="secondary"
          size="sm"
          onClick={() => navigate('/clientes')}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver
        </Button>

        <h1 className="text-2xl font-bold text-gray-900">Nuevo Cliente</h1>
        <p className="mt-1 text-sm text-gray-500">
          Completa el formulario para agregar un nuevo cliente
        </p>
      </div>

      {/* Form */}
      <div className="card">
        <ClienteForm
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
};

export default CreateClientePage;
