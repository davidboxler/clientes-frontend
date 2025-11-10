import React from 'react';
import { useForm } from 'react-hook-form';
import { ClienteFormData } from '@/types/cliente.types';
import { validators } from '@/utils/validators';
import Input from '../common/Input';
import Button from '../common/Button';

interface ClienteFormProps {
  initialData?: ClienteFormData;
  onSubmit: (data: ClienteFormData) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

const ClienteForm: React.FC<ClienteFormProps> = ({
  initialData,
  onSubmit,
  onCancel,
  isLoading = false,
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ClienteFormData>({
    defaultValues: initialData || {
      nombres: '',
      apellidos: '',
      fechaNacimiento: '',
      cuit: '',
      domicilio: '',
      telefonoCelular: '',
      email: '',
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {/* Nombres */}
        <Input
          label="Nombres"
          {...register('nombres', {
            required: 'Los nombres son obligatorios',
            minLength: {
              value: 2,
              message: 'Debe tener al menos 2 caracteres',
            },
            maxLength: {
              value: 100,
              message: 'No debe exceder 100 caracteres',
            },
          })}
          error={errors.nombres?.message}
          placeholder="Juan Carlos"
          required
        />

        {/* Apellidos */}
        <Input
          label="Apellidos"
          {...register('apellidos', {
            required: 'Los apellidos son obligatorios',
            minLength: {
              value: 2,
              message: 'Debe tener al menos 2 caracteres',
            },
            maxLength: {
              value: 100,
              message: 'No debe exceder 100 caracteres',
            },
          })}
          error={errors.apellidos?.message}
          placeholder="Perez Garcia"
          required
        />

        {/* Fecha de Nacimiento */}
        <Input
          label="Fecha de Nacimiento"
          type="date"
          {...register('fechaNacimiento', {
            required: 'La fecha de nacimiento es obligatoria',
            validate: validators.fechaPasada,
          })}
          error={errors.fechaNacimiento?.message}
          required
        />

        {/* CUIT */}
        <Input
          label="CUIT"
          {...register('cuit', {
            required: 'El CUIT es obligatorio',
            validate: validators.cuit,
          })}
          error={errors.cuit?.message}
          placeholder="20111111112"
          helperText="11 dígitos sin guiones"
          maxLength={11}
          required
        />

        {/* Email */}
        <Input
          label="Email"
          type="email"
          {...register('email', {
            required: 'El email es obligatorio',
            validate: validators.email,
          })}
          error={errors.email?.message}
          placeholder="juan.perez@example.com"
          required
        />

        {/* Teléfono Celular */}
        <Input
          label="Teléfono Celular"
          {...register('telefonoCelular', {
            required: 'El teléfono celular es obligatorio',
            validate: validators.telefono,
          })}
          error={errors.telefonoCelular?.message}
          placeholder="+54 11 1234-5678"
          required
        />
      </div>

      {/* Domicilio */}
      <Input
        label="Domicilio"
        {...register('domicilio', {
          required: 'El domicilio es obligatorio',
          minLength: {
            value: 5,
            message: 'Debe tener al menos 5 caracteres',
          },
          maxLength: {
            value: 200,
            message: 'No debe exceder 200 caracteres',
          },
        })}
        error={errors.domicilio?.message}
        placeholder="Av. Corrientes 1234, CABA"
        required
      />

      {/* Botones */}
      <div className="flex justify-end space-x-3">
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancelar
        </Button>
        <Button
          type="submit"
          variant="primary"
          isLoading={isLoading}
        >
          {initialData ? 'Actualizar' : 'Crear'} Cliente
        </Button>
      </div>
    </form>
  );
};

export default ClienteForm;
