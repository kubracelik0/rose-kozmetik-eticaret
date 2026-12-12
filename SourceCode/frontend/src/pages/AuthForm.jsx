import { useState } from 'react'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import { TextField, Button, Stack, Link, Typography, Alert, Box, InputAdornment, IconButton } from '@mui/material'
import Visibility from '@mui/icons-material/Visibility'
import VisibilityOff from '@mui/icons-material/VisibilityOff'
import { useAuth } from '../context/AuthContext'
import { useNotify } from '../context/SnackbarContext'
import { apiError } from '../utils/format'
import { firebaseError } from '../utils/firebaseErrors'
import { Logo } from '../components/Navbar'
import { palette } from '../theme/theme'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const PERKS = ['Track your orders in one place', 'Ask questions about any product', 'Save favourites to your wishlist']

// Shared sign-in / create-account form (Firebase Authentication)
export default function AuthForm({ mode }) {
  const isRegister = mode === 'register'
  const { signIn, register, resetPassword } = useAuth()
  const notify = useNotify()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ name: '', email: '', password: '', password2: '' })
  const [touched, setTouched] = useState({})
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [info, setInfo] = useState('')

  const errors = {
    name: isRegister && form.name.trim().length < 2 ? 'Please enter your name' : '',
    email: !EMAIL_RE.test(form.email.trim()) ? 'Please enter a valid email' : '',
    password: form.password.length < 6 ? 'Password must be at least 6 characters' : '',
    password2: isRegister && form.password2 !== form.password ? 'Passwords don’t match' : '',
  }
  const valid = Object.values(errors).every((e) => !e)

  const field = (name) => ({
    value: form[name],
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
    onBlur: () => setTouched({ ...touched, [name]: true }),
    error: touched[name] && !!errors[name],
    helperText: touched[name] && errors[name],
    fullWidth: true,
    required: true,
  })

  const submit = async (e) => {
    e.preventDefault()
    setTouched({ name: true, email: true, password: true, password2: true })
    if (!valid) return
    setLoading(true)
    setError('')
    setInfo('')
    try {
      const user = isRegister
        ? await register({ name: form.name.trim(), email: form.email.trim(), password: form.password })
        : await signIn({ email: form.email.trim(), password: form.password })
      notify(isRegister ? `Welcome to Rosé Beauty${user.displayName ? `, ${user.displayName}` : ''}!` : 'Welcome back!')
      navigate(location.state?.from || (user.role === 'ADMIN' ? '/admin' : '/'), { replace: true })
    } catch (err) {
      setError(firebaseError(err) || apiError(err))
    } finally {
      setLoading(false)
    }
  }

  const forgot = async () => {
    setTouched({ ...touched, email: true })
    if (errors.email) return
    setError('')
    try {
      await resetPassword(form.email.trim())
      setInfo('If an account exists for that email, a reset link is on its way.')
    } catch (err) {
      setError(firebaseError(err) || 'We couldn’t send the link. Please try again.')
    }
  }

  const pwAdornment = {
    input: {
      endAdornment: (
        <InputAdornment position="end">
          <IconButton onClick={() => setShowPw((s) => !s)} aria-label={showPw ? 'Hide password' : 'Show password'} edge="end">
            {showPw ? <VisibilityOff /> : <Visibility />}
          </IconButton>
        </InputAdornment>
      ),
    },
  }

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, minHeight: { md: 'calc(100vh - 110px)' } }}>
      <Box sx={{ display: { xs: 'none', md: 'flex' }, flexDirection: 'column', justifyContent: 'space-between', p: 7,
        background: `linear-gradient(160deg, ${palette.blush} 0%, ${palette.pink} 100%)` }} className="fade-in">
        <Logo size={26} />
        <Box>
          <Typography variant="h2" sx={{ maxWidth: 420, mb: 3, color: 'var(--fuchsia)' }}>
            {isRegister ? 'Skin first. Makeup second.' : 'Good to see you again.'}
          </Typography>
          <Stack spacing={1.25}>
            {PERKS.map((p) => (
              <Stack key={p} direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                <Box sx={{ width: 6, height: 6, borderRadius: '50%', bgcolor: 'var(--fuchsia)' }} />
                <Typography>{p}</Typography>
              </Stack>
            ))}
          </Stack>
        </Box>
        <Typography variant="body2" color="text.secondary">Secure sign-in powered by Firebase.</Typography>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', px: 3, py: { xs: 5, md: 8 } }}>
        <Box sx={{ width: '100%', maxWidth: 400 }} className="fade-up">
          <Typography variant="overline" color="text.secondary">{isRegister ? 'New here?' : 'Welcome back'}</Typography>
          <Typography variant="h3" component="h1" sx={{ mb: 1, color: 'var(--fuchsia)' }}>{isRegister ? 'Create account' : 'Sign in'}</Typography>
          <Typography color="text.secondary" sx={{ mb: 4 }}>
            {isRegister ? 'Join in a few seconds — it’s free.' : 'Sign in to check out, track orders and more.'}
          </Typography>
          <Stack spacing={2} component="form" onSubmit={submit} noValidate>
            {error && <Alert severity="error">{error}</Alert>}
            {info && <Alert severity="success">{info}</Alert>}
            {isRegister && <TextField label="Full name" autoComplete="name" {...field('name')} />}
            <TextField label="Email" type="email" autoComplete="email" {...field('email')} />
            <TextField label="Password" type={showPw ? 'text' : 'password'}
              autoComplete={isRegister ? 'new-password' : 'current-password'} {...field('password')} slotProps={pwAdornment} />
            {isRegister && (
              <TextField label="Confirm password" type={showPw ? 'text' : 'password'} autoComplete="new-password" {...field('password2')} />
            )}
            {!isRegister && (
              <Box sx={{ textAlign: 'right', mt: '4px !important' }}>
                <Link component="button" type="button" variant="body2" color="text.secondary" onClick={forgot}>Forgot password?</Link>
              </Box>
            )}
            <Button type="submit" variant="contained" size="large" loading={loading}>{isRegister ? 'Create account' : 'Sign in'}</Button>
            <Typography variant="body2" sx={{ textAlign: 'center', pt: 1 }}>
              {isRegister ? 'Already have an account? ' : 'New to Rosé Beauty? '}
              <Link component={RouterLink} to={isRegister ? '/login' : '/register'} state={location.state} sx={{ fontWeight: 600, color: 'text.primary' }}>
                {isRegister ? 'Sign in' : 'Create an account'}
              </Link>
            </Typography>
          </Stack>
        </Box>
      </Box>
    </Box>
  )
}
