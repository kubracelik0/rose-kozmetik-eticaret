import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import EmptyState from './EmptyState'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'

// Giriş gerektiren sayfaları korur; adminOnly ile sadece admin görebilir
export default function RequireAuth({ children, adminOnly = false }) {
  const { user, isAdmin } = useAuth()
  const location = useLocation()
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (adminOnly && !isAdmin) {
    return <EmptyState icon={<LockOutlinedIcon />} title="Bu sayfa sadece admin içindir" text="Admin hesabıyla giriş yapmalısın." />
  }
  return children
}
