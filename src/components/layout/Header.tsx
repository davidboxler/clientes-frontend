import { Link } from 'react-router-dom';
import { Users } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white shadow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <Link to="/clientes" className="flex items-center space-x-3">
            <Users className="h-8 w-8 text-primary-600" />
            <div>
              <h1 className="text-2xl font-bold text-gray-900">
                Gestión de Clientes
              </h1>
              <p className="text-sm text-gray-500">Sistema de administración</p>
            </div>
          </Link>

          <nav className="flex space-x-4">
            <Link
              to="/clientes"
              className="text-gray-700 hover:text-primary-600 px-3 py-2 rounded-md text-sm font-medium"
            >
              Clientes
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
