import { useState } from 'react'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import { Card, CardContent, TextField, Button, Stack, Link, Typography, Alert, Box, InputAdornment, IconButton } from '@mui/material'
import Visibility from '@mui/icons-material/Visibility'
import VisibilityOff from '@mui/icons-material/VisibilityOff'
import SpaIcon from '@mui/icons-material/Spa'
import { useAuth } from '../context/AuthContext'
import { useNotify } from '../context/SnackbarContext'
import { apiError } from '../utils/format'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Giriş ve üye ol ekranlarının ortak formu
export default function AuthForm({ mode }) {
  const isRegister = mode === 'register'
  const { signIn } = useAuth()
  const notify = useNotify()
  const navigate = useNavigate()
  const location = useLocation()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [touched, setTouched] = useState({})
  const [showPw, setShowPw] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const errors = {
    name: isRegister && form.name.trim().length < 2 ? 'Adını yazmalısın' : '',
    email: !EMAIL_RE.test(form.email.trim()) ? 'Geçerli bir e-posta yaz' : '',
    password: form.password.length < 6 ? 'Şifre en az 6 karakter olmalı' : '',
  }
  const valid = !errors.name && !errors.email && !errors.password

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
    setTouched({ name: true, email: true, password: true })
    if (!valid) return
    setLoading(true)
    setError('')
    try {
      // TODO (Firebase): şifre burada Firebase'e gönderilecek; geçici girişte şifre kullanılmaz
      const user = await signIn({ email: form.email, displayName: isRegister ? form.name : undefined })
      notify(isRegister ? `Aramıza hoş geldin ${user.displayName || ''} 💗` : 'Tekrar hoş geldin 💗')
      navigate(location.state?.from || (user.role === 'ADMIN' ? '/admin' : '/'), { replace: true })
    } catch (err) {
      setError(apiError(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card sx={{ maxWidth: 440, mx: 'auto', mt: { md: 4 } }}>
      <CardContent sx={{ p: { xs: 3, sm: 5 } }}>
        <Box sx={{ textAlign: 'center', mb: 3 }}>
          <SpaIcon color="primary" sx={{ fontSize: 44 }} />
          <Typography variant="h4" component="h1" color="primary.dark">{isRegister ? 'Üye Ol' : 'Giriş Yap'}</Typography>
          <Typography color="text.secondary">{isRegister ? 'Pembe dünyamıza katıl ✨' : 'Seni tekrar görmek çok güzel!'}</Typography>
        </Box>
        <Stack spacing={2} component="form" onSubmit={submit} noValidate>
          {error && <Alert severity="error">{error}</Alert>}
          {isRegister && <TextField label="Ad Soyad" autoComplete="name" {...field('name')} />}
          <TextField label="E-posta" type="email" autoComplete="email" {...field('email')} />
          <TextField
            label="Şifre"
            type={showPw ? 'text' : 'password'}
            autoComplete={isRegister ? 'new-password' : 'current-password'}
            {...field('password')}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={() => setShowPw((s) => !s)} aria-label={showPw ? 'Şifreyi gizle' : 'Şifreyi göster'} edge="end">
                      {showPw ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
          <Button type="submit" variant="contained" size="large" loading={loading}>{isRegister ? 'Üye Ol' : 'Giriş Yap'}</Button>
          <Typography variant="body2" sx={{ textAlign: 'center' }}>
            {isRegister ? 'Zaten üye misin? ' : 'Hesabın yok mu? '}
            <Link component={RouterLink} to={isRegister ? '/login' : '/register'} state={location.state}>
              {isRegister ? 'Giriş yap' : 'Üye ol'}
            </Link>
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  )
}
