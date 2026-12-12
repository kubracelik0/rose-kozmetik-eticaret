import { Link as RouterLink } from 'react-router-dom'
import { Card, CardContent, TextField, Button, Stack, Link, Typography } from '@mui/material'
import PageTitle from '../components/PageTitle'

// TODO: /api/auth/login'e bağla
export default function Login() {
  return (
    <Card sx={{ maxWidth: 420, mx: 'auto' }}>
      <CardContent sx={{ p: 4 }}>
        <PageTitle>Giriş Yap</PageTitle>
        <Stack spacing={2} component="form" onSubmit={(e) => e.preventDefault()}>
          <TextField label="E-posta" type="email" fullWidth />
          <TextField label="Şifre" type="password" fullWidth />
          <Button type="submit" variant="contained" size="large">Giriş Yap</Button>
          <Typography variant="body2" sx={{ textAlign: 'center' }}>
            Hesabın yok mu? <Link component={RouterLink} to="/register">Üye ol</Link>
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  )
}
