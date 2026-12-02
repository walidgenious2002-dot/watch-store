import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth.js'

function Loader() {
  return <p className="py-20 text-center text-slate-500">Loading...</p>
}

export function ProtectedRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <Loader />
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  return <Outlet />
}

export function PublicRoute() {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <Loader />
  // Login hoye gele age je page e jete chaisilo sekhane pathai
  if (user) return <Navigate to={location.state?.from ?? '/watches'} replace />
  return <Outlet />
}
