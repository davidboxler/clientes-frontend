# Instalación del Frontend - Clientes

## Estado Actual del Proyecto

**Archivos creados (25+ archivos)**:
- Configuración completa (Vite, TypeScript, Tailwind)
- Tipos TypeScript completos
- Servicios API con Axios
- Context API
- HOCs (withLoading, withErrorBoundary)
- Utilidades de validación y formateo
- Layout y estructura base
- App.tsx con routing

## Instalar dependencias

```bash
npm install
```

### Componentes Comunes (src/components/common/):
- Button.tsx
- Input.tsx
- Pagination.tsx
- SearchBar.tsx
- Modal.tsx

### Componentes de Clientes (src/components/clientes/):
- ClientesList.tsx 
- ClienteCard.tsx
- ClienteForm.tsx 
- DeleteClienteModal.tsx

### Páginas (src/pages/):
- ClientesPage.tsx 
- CreateClientePage.tsx 
- EditClientePage.tsx 

### Tests (src/__tests__/):
- setup.ts
- validators.test.ts
- ClienteForm.test.tsx

## Nota

El backend debe estar corriendo en http://localhost:8080 para que el frontend funcione correctamente.
