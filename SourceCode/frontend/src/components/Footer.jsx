import { Link as RouterLink } from 'react-router-dom'
import { Box, Container, Typography, Link, Stack } from '@mui/material'
import FavoriteIcon from '@mui/icons-material/Favorite'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: 'secondary.light', py: 4, mt: 6 }}>
      <Container maxWidth="lg">
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="body2" color="text.secondary">
            © {YEAR} Rosé Beauty · Güzelliğin pembe hali{' '}
            <FavoriteIcon sx={{ fontSize: 14, color: 'primary.main', verticalAlign: 'middle' }} />
          </Typography>
          <Stack direction="row" spacing={3}>
            <Link component={RouterLink} to="/products" color="text.secondary" underline="hover">Ürünler</Link>
            <Link component={RouterLink} to="/contact" color="text.secondary" underline="hover">İletişim</Link>
            <Link component={RouterLink} to="/orders" color="text.secondary" underline="hover">Siparişlerim</Link>
          </Stack>
        </Stack>
      </Container>
    </Box>
  )
}
