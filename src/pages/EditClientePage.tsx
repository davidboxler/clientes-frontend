import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useClientesContext } from '@/context/ClientesContext';
import { ClienteFormData } from '@/types/cliente.types';
import ClienteForm from '@/components/clientes/ClienteForm';
import Button from '@/components/common/Button';
import { LoadingSpinner } from '@/hoc/withLoading';

const EditClientePage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getCliente, updateCliente, isLoading } = useClientesContext();
  const [initialData, setInitialData] = useState<ClienteFormData | null>(null);
  const [loadingCliente, setLoadingCliente] = useState(true);

  useEffect(() => {
    const loadCliente = async () => {
      if (!id) {
        navigate('/clientes');
        return;
      }

      try {
        setLoadingCliente(true);
        const cliente = await getCliente(Number(id));
        setInitialData({
          nombres: cliente.nombres,
          apellidos: cliente.apellidos,
          fechaNacimiento: cliente.fechaNacimiento,
          cuit: cliente.cuit,
          domicilio: cliente.domicilio,
          telefonoCelular: cliente.telefonoCelular,
          email: cliente.email,
        });
      } catch (error) {
        console.error('Error al cargar cliente:', error);
        navigate('/clientes');
      } finally {
        setLoadingCliente(false);
      }
    };

    loadCliente();
  }, [id, getCliente, navigate]);

  const handleSubmit = async (data: ClienteFormData) => {
    if (!id) return;

    try {
      await updateCliente(Number(id), data);
      navigate('/clientes');
    } catch (error) {
      // El error ya se maneja en el context con toast
      console.error('Error al actualizar cliente:', error);
    }
  };

  const handleCancel = () => {
    navigate('/clientes');
  };

  if (loadingCliente) {
    return (
      <div className="flex justify-center items-center min-h-[400px]">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!initialData) {
    return null;
  }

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

        <h1 className="text-2xl font-bold text-gray-900">Editar Cliente</h1>
        <p className="mt-1 text-sm text-gray-500">
          Actualiza la información del cliente
        </p>
      </div>

      {/* Form */}
      <div className="card">
        <ClienteForm
          initialData={initialData}
          onSubmit={handleSubmit}
          onCancel={handleCancel}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
};

export default EditClientePage;
