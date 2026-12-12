import { Link as RouterLink } from 'react-router-dom'
import { Box, Typography, Button, Stack, Card, CardActionArea, Alert } from '@mui/material'
import BrushOutlinedIcon from '@mui/icons-material/BrushOutlined'
import SpaOutlinedIcon from '@mui/icons-material/SpaOutlined'
import LocalFloristOutlinedIcon from '@mui/icons-material/LocalFloristOutlined'
import FaceRetouchingNaturalIcon from '@mui/icons-material/FaceRetouchingNatural'
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined'
import VerifiedOutlinedIcon from '@mui/icons-material/VerifiedOutlined'
import AutorenewIcon from '@mui/icons-material/Autorenew'
import useApi from '../utils/useApi'
import ProductGrid from '../components/ProductGrid'
import Loading from '../components/Loading'

const CATEGORY_ICONS = {
  Makyaj: <BrushOutlinedIcon />,
  'Cilt Bakımı': <SpaOutlinedIcon />,
  Parfüm: <LocalFloristOutlinedIcon />,
  'Saç Bakımı': <FaceRetouchingNaturalIcon />,
}

const PERKS = [
  { icon: <LocalShippingOutlinedIcon />, title: 'Ücretsiz Kargo', text: 'Tüm siparişlerde' },
  { icon: <VerifiedOutlinedIcon />, title: '%100 Orijinal', text: 'Tüm ürünler faturalı' },
  { icon: <AutorenewIcon />, title: 'Kolay İade', text: '14 gün içinde ücretsiz iade' },
]

export default function Home() {
  const categories = useApi('/categories')
  const products = useApi('/products')

  return (
    <Stack spacing={6}>
      {/* Karşılama alanı */}
      <Box
        sx={{
          borderRadius: 6,
          p: { xs: 4, md: 8 },
          background: 'linear-gradient(135deg, #FCE4EC 0%, #F8BBD0 55%, #F48FB1 100%)',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <Typography variant="overline" color="primary.dark" sx={{ letterSpacing: 3 }}>Yeni Sezon</Typography>
        <Typography variant="h3" component="h1" color="primary.dark" gutterBottom sx={{ fontSize: { xs: '2rem', md: '3rem' } }}>
          Işıltını keşfet ✨
        </Typography>
        <Typography variant="h6" color="text.secondary" sx={{ mb: 4, fontWeight: 400 }}>
          Makyaj, cilt bakımı ve parfümde en sevilen ürünler burada.
        </Typography>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ justifyContent: 'center' }}>
          <Button variant="contained" size="large" component={RouterLink} to="/products">Alışverişe Başla</Button>
          <Button variant="outlined" size="large" component={RouterLink} to="/register" sx={{ bgcolor: 'rgba(255,255,255,.6)' }}>
            Üye Ol
          </Button>
        </Stack>
      </Box>

      {/* Avantajlar */}
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' } }}>
        {PERKS.map((p) => (
          <Stack key={p.title} direction="row" spacing={2} sx={{ alignItems: 'center', p: 2, borderRadius: 4, bgcolor: 'background.paper' }}>
            <Box sx={{ color: 'primary.main', display: 'flex' }}>{p.icon}</Box>
            <Box>
              <Typography sx={{ fontWeight: 600 }}>{p.title}</Typography>
              <Typography variant="body2" color="text.secondary">{p.text}</Typography>
            </Box>
          </Stack>
        ))}
      </Box>

      {/* Kategoriler */}
      <Box component="section" aria-labelledby="kategoriler">
        <Typography id="kategoriler" variant="h5" component="h2" color="primary.dark" sx={{ mb: 2 }}>Kategoriler</Typography>
        {categories.loading ? <Loading /> : categories.error ? <Alert severity="error">{categories.error}</Alert> : (
          <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' } }}>
            {categories.data.map((c) => (
              <Card key={c.id}>
                <CardActionArea component={RouterLink} to={`/products?category=${c.id}`}
                  sx={{ p: 3, textAlign: 'center', '&:hover .cat-icon': { transform: 'scale(1.1)' } }}>
                  <Box className="cat-icon" sx={{ width: 64, height: 64, mx: 'auto', mb: 1, borderRadius: '50%', bgcolor: 'secondary.light',
                    color: 'primary.main', display: 'grid', placeItems: 'center', transition: 'transform .2s', '& svg': { fontSize: 32 } }}>
                    {CATEGORY_ICONS[c.name] || <SpaOutlinedIcon />}
                  </Box>
                  <Typography sx={{ fontWeight: 600 }}>{c.name}</Typography>
                </CardActionArea>
              </Card>
            ))}
          </Box>
        )}
      </Box>

      {/* Öne çıkan ürünler */}
      <Box component="section" aria-labelledby="one-cikanlar">
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography id="one-cikanlar" variant="h5" component="h2" color="primary.dark">Öne Çıkanlar</Typography>
          <Button component={RouterLink} to="/products">Tümünü Gör →</Button>
        </Box>
        {products.loading ? <Loading /> : products.error ? <Alert severity="error">{products.error}</Alert> : (
          <ProductGrid products={products.data.filter((p) => p.stock > 0).slice(0, 8)} />
        )}
      </Box>
    </Stack>
  )
}
