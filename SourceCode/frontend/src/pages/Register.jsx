import { Link as RouterLink } from 'react-router-dom'
import { Card, CardContent, TextField, Button, Stack, Link, Typography } from '@mui/material'
import PageTitle from '../components/PageTitle'

// TODO: /api/auth/register'a bağla
export default function Register() {
  return (
    <Card sx={{ maxWidth: 420, mx: 'auto' }}>
      <CardContent sx={{ p: 4 }}>
        <PageTitle>Üye Ol</PageTitle>
        <Stack spacing={2} component="form" onSubmit={(e) => e.preventDefault()}>
          <TextField label="Ad Soyad" fullWidth />
          <TextField label="E-posta" type="email" fullWidth />
          <TextField label="Şifre" type="password" fullWidth />
          <Button type="submit" variant="contained" size="large">Üye Ol</Button>
          <Typography variant="body2" sx={{ textAlign: 'center' }}>
            Zaten üye misin? <Link component={RouterLink} to="/login">Giriş yap</Link>
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  )
}
