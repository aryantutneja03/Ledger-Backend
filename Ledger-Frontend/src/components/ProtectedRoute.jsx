import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'
import { FullPageLoader } from './Spinner.jsx'

export function ProtectedRoute({ children }) {
  const { isAuthenticated, bootstrapping } = useAuth()
  const location = useLocation()

  if (bootstrapping) return <FullPageLoader label="Restoring your session…" />
  if (!isAuthenticated) return <Navigate to="/login" state={{ from: location }} replace />
  return children
}

export function PublicOnlyRoute({ children }) {
  const { isAuthenticated, bootstrapping } = useAuth()
  if (bootstrapping) return <FullPageLoader />
  if (isAuthenticated) return <Navigate to="/dashboard" replace />
  return children
}
