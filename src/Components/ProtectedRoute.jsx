import { Navigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

function ProtectedRoute({ children }) {
    const { user, loading, error } = useAuth()

    if (loading) {
        return <p className="shop-status" role="status">Checking your account…</p>
    }

    if (error) {
        return <p className="shop-error" role="alert">{error}</p>
    }

    if (!user) {
        return <Navigate to="/login" replace />
    }

    return children
}

export default ProtectedRoute
