import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/layout/Layout'
import ClientesPage from './pages/ClientesPage'
import CreateClientePage from './pages/CreateClientePage'
import EditClientePage from './pages/EditClientePage'
import ErrorBoundary from './hoc/withErrorBoundary'

function App() {
  return (
    <ErrorBoundary>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Navigate to="/clientes" replace />} />
          <Route path="clientes" element={<ClientesPage />} />
          <Route path="clientes/nuevo" element={<CreateClientePage />} />
          <Route path="clientes/:id/editar" element={<EditClientePage />} />
          <Route path="*" element={<Navigate to="/clientes" replace />} />
        </Route>
      </Routes>
    </ErrorBoundary>
  )
}

export default App
