# Sistema de Gestión de Clientes - Frontend

Frontend desarrollado en React + TypeScript + Vite para el sistema de gestión de clientes (ABM).

## Tecnologías

- **React 18** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Vite 5** - Build tool y dev server
- **Tailwind CSS** - Framework CSS utility-first
- **React Router DOM v6** - Enrutamiento
- **React Hook Form** - Manejo de formularios
- **Axios** - Cliente HTTP
- **React Hot Toast** - Notificaciones
- **Lucide React** - Iconos
- **Vitest** - Framework de testing
- **React Testing Library** - Testing de componentes

## Características

- CRUD completo de clientes
- Búsqueda y filtrado
- Paginación
- Validaciones del lado del cliente
- Manejo de errores global
- HOCs (Higher Order Components)
- Context API para estado global
- Componentes reutilizables
- Diseño responsive
- Tests unitarios y de integración
- Validación CUIT con algoritmo de checksum

## Requisitos Previos

- Node.js 18+
- npm o yarn
- Backend API corriendo en `http://localhost:8080`

## Instalación

1. Clonar el repositorio:
```bash
git clone <repository-url>
cd clientes-frontend
```

2. Instalar dependencias:
```bash
npm install
```

3. Configurar variables de entorno (opcional):
```bash
cp .env.example .env
```

4. Iniciar el servidor de desarrollo:
```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:3000`

## Estructura del Proyecto

```
src/
├── components/           # Componentes React
│   ├── clientes/        # Componentes específicos de clientes
│   │   ├── ClienteCard.tsx
│   │   ├── ClienteForm.tsx
│   │   ├── ClientesList.tsx
│   │   └── DeleteClienteModal.tsx
│   └── common/          # Componentes reutilizables
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Modal.tsx
│       ├── Pagination.tsx
│       └── SearchBar.tsx
├── context/             # Context API
│   └── ClientesContext.tsx
├── hoc/                 # Higher Order Components
│   ├── withErrorBoundary.tsx
│   └── withLoading.tsx
├── pages/               # Páginas/Vistas
│   ├── ClientesPage.tsx
│   ├── CreateClientePage.tsx
│   └── EditClientePage.tsx
├── services/            # Servicios y API
│   ├── api.service.ts
│   └── clientes.service.ts
├── types/               # Tipos TypeScript
│   ├── api.types.ts
│   └── cliente.types.ts
├── utils/               # Utilidades
│   ├── formatters.ts
│   └── validators.ts
├── __tests__/           # Tests
│   ├── components/
│   ├── services/
│   └── utils/
├── App.tsx              # Componente principal
├── main.tsx            # Entry point
└── index.css           # Estilos globales
```

## Scripts Disponibles

```bash
# Desarrollo
npm run dev              # Inicia servidor de desarrollo

# Build
npm run build           # Genera build de producción
npm run preview         # Preview del build de producción

# Testing
npm run test            # Ejecuta tests
npm run test:ui         # Ejecuta tests con UI
npm run coverage        # Genera reporte de cobertura

# Linting
npm run lint            # Ejecuta ESLint
```

## Configuración

### Proxy API

El proyecto está configurado para hacer proxy de las peticiones API al backend:

```typescript
// vite.config.ts
server: {
  port: 3000,
  proxy: {
    '/api': {
      target: 'http://localhost:8080',
      changeOrigin: true,
    },
  },
}
```

### Path Aliases

Se configuró el alias `@` para imports absolutos:

```typescript
import { Cliente } from '@/types/cliente.types';
import Button from '@/components/common/Button';
```

## Páginas

### Listado de Clientes (`/clientes`)
- Tabla paginada de clientes
- Búsqueda por nombre, apellido o CUIT
- Acciones: Ver, Editar, Eliminar
- Botón para crear nuevo cliente

### Crear Cliente (`/clientes/nuevo`)
- Formulario con validaciones
- Campos: Nombres, Apellidos, Fecha de Nacimiento, CUIT, Domicilio, Teléfono, Email
- Validación CUIT con algoritmo de checksum
- Validación de campos requeridos y formatos

### Editar Cliente (`/clientes/editar/:id`)
- Formulario precargado con datos del cliente
- Mismas validaciones que creación
- Actualización en tiempo real

## Componentes Principales

### ClienteForm
Formulario reutilizable para crear y editar clientes con React Hook Form.

```typescript
<ClienteForm
  initialData={cliente}
  onSubmit={handleSubmit}
  onCancel={handleCancel}
  isLoading={isLoading}
/>
```

### ClienteCard
Tarjeta de cliente para mostrar información resumida.

```typescript
<ClienteCard
  cliente={cliente}
  onDelete={handleDelete}
/>
```

### HOCs

#### withLoading
Muestra spinner de carga mientras se obtienen datos.

```typescript
const MyComponentWithLoading = withLoading(MyComponent);
<MyComponentWithLoading isLoading={isLoading} />
```

#### withErrorBoundary
Captura errores de React y muestra UI de fallback.

```typescript
const MyComponentWithErrorBoundary = withErrorBoundary(MyComponent);
```

## Validaciones

### Validador CUIT
Implementa el algoritmo oficial de validación CUIT argentino:

```typescript
validators.cuit('20111111112') // ✅ true
validators.cuit('20111111119') // ❌ 'CUIT inválido'
```

Algoritmo:
1. Verifica 11 dígitos
2. Multiplica cada dígito por: [5,4,3,2,7,6,5,4,3,2]
3. Suma los resultados
4. Calcula el dígito verificador: 11 - (suma % 11)
5. Casos especiales: 11→0, 10→9

### Otros Validadores
- `required` - Campo obligatorio
- `email` - Formato de email válido
- `telefono` - Teléfono argentino
- `fechaPasada` - Fecha no puede ser futura

## Context API

### ClientesContext
Maneja el estado global de clientes:

```typescript
const {
  clientes,
  isLoading,
  totalPages,
  currentPage,
  fetchClientes,
  searchClientes,
  createCliente,
  updateCliente,
  deleteCliente,
  getCliente,
} = useClientesContext();
```

## Testing

### Ejecutar Tests

```bash
# Todos los tests
npm run test

# Con UI interactiva
npm run test:ui

# Con cobertura
npm run coverage

# Watch mode
npm run test -- --watch
```

### Cobertura de Tests

- Componentes (ClienteForm, ClienteCard, Button, Input)
- Validadores (CUIT, email, teléfono, fechas)
- Servicios API
- Formateadores (fechas, CUIT, teléfono)

## Patrones y Mejores Prácticas

- **HOCs** para funcionalidad compartida (loading, error boundaries)
- **Context API** para estado global
- **Custom Hooks** para lógica reutilizable
- **TypeScript** para type safety
- **React Hook Form** para optimización de formularios
- **Componentes controlados** para inputs
- **Error boundaries** para manejo de errores
- **Lazy loading** para optimización
- **Path aliases** para imports limpios

## Integración con Backend

El frontend se comunica con el backend mediante Axios:

**Base URL**: `http://localhost:8080/api/v1`

**Endpoints utilizados**:
- `GET /clientes` - Listar clientes (paginado)
- `GET /clientes/search?q={texto}` - Buscar clientes
- `GET /clientes/{id}` - Obtener cliente por ID
- `POST /clientes` - Crear cliente
- `PUT /clientes/{id}` - Actualizar cliente
- `DELETE /clientes/{id}` - Eliminar cliente

## Ejemplo de Uso

```typescript
// Crear cliente
const formData = {
  nombres: 'Juan',
  apellidos: 'Perez',
  fechaNacimiento: '1990-01-01',
  cuit: '20111111112',
  domicilio: 'Calle Falsa 123',
  telefonoCelular: '1145678900',
  email: 'juan.perez@example.com'
};

await createCliente(formData);

// Buscar clientes
await searchClientes('Juan', { page: 0, size: 10 });

// Actualizar cliente
await updateCliente(1, formData);

// Eliminar cliente
await deleteCliente(1);
```

## Deployment

### Build para Producción

```bash
npm run build
```

Los archivos generados estarán en la carpeta `dist/`.

### Variables de Entorno

Crear archivo `.env.production`:

```env
VITE_API_URL=https://api.produccion.com
```

## Contribuir

1. Fork el proyecto
2. Crear una rama (`git checkout -b feature/nueva-caracteristica`)
3. Commit cambios (`git commit -m 'Agregar nueva característica'`)
4. Push a la rama (`git push origin feature/nueva-caracteristica`)
5. Abrir Pull Request

## Licencia

Este proyecto está bajo licencia MIT.

## Autor

Desarrollado como ejercicio práctico de React + TypeScript.

## Reporte de Bugs

Para reportar bugs, crear un issue en el repositorio con:
- Descripción del problema
- Pasos para reproducir
- Comportamiento esperado vs actual
- Screenshots (si aplica)

## Recursos

- [React Documentation](https://react.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Vite Documentation](https://vitejs.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/)
- [React Hook Form](https://react-hook-form.com/)
- [Vitest](https://vitest.dev/)