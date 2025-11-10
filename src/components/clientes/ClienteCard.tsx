import React from 'react';
import { Link } from 'react-router-dom';
import { Edit, Trash2, Mail, Phone, MapPin, Calendar } from 'lucide-react';
import { Cliente } from '@/types/cliente.types';
import { formatCuit, formatDate, getInitials } from '@/utils/formatters';
import Button from '../common/Button';

interface ClienteCardProps {
  cliente: Cliente;
  onDelete: (id: number) => void;
}

const ClienteCard: React.FC<ClienteCardProps> = ({ cliente, onDelete }) => {
  const initials = getInitials(cliente.nombres, cliente.apellidos);

  return (
    <div className="card hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-center space-x-4">
          {/* Avatar */}
          <div className="flex-shrink-0">
            <div className="h-12 w-12 rounded-full bg-primary-100 flex items-center justify-center">
              <span className="text-lg font-semibold text-primary-700">
                {initials}
              </span>
            </div>
          </div>

          {/* Info */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900">
              {cliente.nombres} {cliente.apellidos}
            </h3>
            <p className="text-sm text-gray-500">
              CUIT: {formatCuit(cliente.cuit)}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex space-x-2">
          <Link to={`/clientes/${cliente.id}/editar`}>
            <Button variant="secondary" size="sm">
              <Edit className="h-4 w-4 mr-1" />
              Editar
            </Button>
          </Link>
          <Button
            variant="danger"
            size="sm"
            onClick={() => onDelete(cliente.id)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Details */}
      <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
        <div className="flex items-center text-gray-600">
          <Mail className="h-4 w-4 mr-2 text-gray-400" />
          {cliente.email}
        </div>
        <div className="flex items-center text-gray-600">
          <Phone className="h-4 w-4 mr-2 text-gray-400" />
          {cliente.telefonoCelular}
        </div>
        <div className="flex items-center text-gray-600">
          <MapPin className="h-4 w-4 mr-2 text-gray-400" />
          {cliente.domicilio}
        </div>
        <div className="flex items-center text-gray-600">
          <Calendar className="h-4 w-4 mr-2 text-gray-400" />
          {formatDate(cliente.fechaNacimiento)}
        </div>
      </div>
    </div>
  );
};

export default ClienteCard;
