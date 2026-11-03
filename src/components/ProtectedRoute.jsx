import { Navigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export default function ProtectedRoute({ role, children }) {
  const { session, loading } = useAuth()

  if (loading) {
    return (
      <div className="mono" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', color: 'var(--muted)' }}>
        Loading...
      </div>
    )
  }

  if (!session || session.role !== role) {
    return <Navigate to={role === 'official' ? '/official-login' : '/login'} replace />
  }

  return children
}