import { Link as RouterLink } from 'react-router-dom'
import { Box, Button, Chip, Skeleton, Stack, Typography } from '@mui/material'
import { Moon, Sparkle } from './Decor'
import { badgeFor } from './StockChip'
import { SITE_IMAGES } from '../utils/images'
import { formatPrice } from '../utils/format'
import { useCart } from '../context/CartContext'
import { useNotify } from '../context/SnackbarContext'

// Ana sayfadaki "In the spotlight": şeffaf görsel doğrudan sayfanın zemininde durur.
// Ad, fiyat ve stok katalogdaki gerçek üründen gelir.
export default function Spotlight({ products, loading }) {
  const { addItem, openDrawer } = useCart()
  const notify = useNotify()
  const product = (products || []).find((p) => /miss dior/i.test(p.name))
  if (!loading && !product) return null

  const badge = product && badgeFor(product)
  const soldOut = product?.stock <= 0

  const handleAdd = () => {
    if (addItem(product, 1) > 0) openDrawer()
    else notify('No more of this one in stock', 'warning')
  }

  return (
    <Box component="section" aria-labelledby="spotlight-title"
      sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(0, 1.15fr) minmax(0, 1fr)' }, alignItems: 'center', columnGap: { md: 5 }, rowGap: 1 }}>
      <Box sx={{ position: 'relative', width: '100%', maxWidth: { xs: 460, md: 660 }, mx: 'auto' }}>
        <Box component={product ? RouterLink : 'div'} to={product && `/products/${product.id}`} tabIndex={-1} aria-hidden sx={{ display: 'block' }}>
          <Box component="img" src={SITE_IMAGES.spotlight} alt="" width={676} height={675} loading="lazy" sx={{ display: 'block', width: '100%', height: 'auto' }} />
        </Box>
        <Sparkle size={30} sx={{ position: 'absolute', top: '9%', left: '60%' }} />
        <Sparkle size={18} delay={1.2} sx={{ position: 'absolute', top: '46%', right: '1%' }} />
        <Sparkle size={22} delay={2} sx={{ position: 'absolute', bottom: '5%', left: '9%' }} />
      </Box>

      <Box sx={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: { xs: 'center', md: 'flex-start' }, textAlign: { xs: 'center', md: 'left' } }}>
        <Moon size={30} delay={0.6} sx={{ position: 'absolute', top: -8, right: { md: 24 }, display: { xs: 'none', md: 'block' } }} />
        <Typography sx={{ fontFamily: 'var(--font-script)', fontSize: { xs: '1.3rem', md: '1.7rem' } }}>In the spotlight</Typography>
        <Typography id="spotlight-title" variant="h2" sx={{ fontSize: { xs: '2.7rem', sm: '3.4rem', md: '3.6rem', lg: '4.3rem' }, color: 'var(--fuchsia)', mt: 1, mb: 2 }}>
          Miss Dior Blooming Bouquet
        </Typography>
        {product ? (
          <>
            <Typography sx={{ fontWeight: 600 }}>{product.brand} · {product.name.replace(/^miss dior blooming bouquet\s*/i, '') || product.categoryName}</Typography>
            <Typography sx={{ mt: 1, maxWidth: 420 }}>{product.description}</Typography>
            <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', mt: 2.5, mb: 3 }}>
              <Typography sx={{ fontWeight: 800, letterSpacing: '-0.02em', fontSize: { xs: '1.7rem', md: '2rem' }, lineHeight: 1 }}>{formatPrice(product.price)}</Typography>
              {badge && <Chip size="small" label={badge.label} sx={badge.sx} />}
            </Stack>
            <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1.5, justifyContent: { xs: 'center', md: 'flex-start' }, '& .MuiButton-root': { px: { xs: 3, sm: 4 } } }}>
              {!soldOut && <Button variant="contained" size="large" onClick={handleAdd} aria-label={`Add ${product.name} to bag`}>Add to bag</Button>}
              <Button variant={soldOut ? 'contained' : 'outlined'} size="large" component={RouterLink} to={`/products/${product.id}`}>Discover the scent</Button>
            </Stack>
          </>
        ) : (
          <Box role="status" aria-label="Loading product" sx={{ width: '100%', maxWidth: 420 }}>
            <Skeleton /><Skeleton /><Skeleton width="60%" sx={{ mx: { xs: 'auto', md: 0 } }} />
            <Skeleton variant="rounded" height={52} sx={{ mt: 3, borderRadius: 999 }} />
          </Box>
        )}
      </Box>
    </Box>
  )
}
