import { Navigate, useLocation } from 'react-router-dom'
import LockOutlinedIcon from '@mui/icons-material/LockOutlined'
import { useAuth } from '../context/AuthContext'
import EmptyState from './EmptyState'
import Loading from './Loading'
import Page from './Page'

// Giriş gerektiren sayfaları korur; adminOnly ile sadece admin görebilir
export default function RequireAuth({ children, adminOnly = false }) {
  const { user, isAdmin, initializing } = useAuth()
  const location = useLocation()
  if (initializing) return <Loading text="Checking your session…" />
  if (!user) return <Navigate to="/login" replace state={{ from: location.pathname }} />
  if (adminOnly && !isAdmin) {
    return (
      <Page>
        <EmptyState icon={<LockOutlinedIcon />} title="Admins only" text="Please sign in with an admin account to see this page." />
      </Page>
    )
  }
  return children
}
