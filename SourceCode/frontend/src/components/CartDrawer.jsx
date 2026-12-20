import { Link as RouterLink } from 'react-router-dom'
import { Drawer, Box, Typography, IconButton, Stack, Button, Divider, LinearProgress } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import ProductImage from './ProductImage'
import { palette } from '../theme/theme'

const GIFT_AT = 5000 // bu tutarın üstünde hediye mini ürün

export function QtyStepper({ value, onChange, max, label, size = 'small' }) {
  return (
    <Stack direction="row" sx={{ alignItems: 'center', border: 1, borderColor: 'divider', borderRadius: 999, width: 'fit-content' }}>
      <IconButton size={size} onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label={`Decrease ${label} quantity`}><RemoveIcon fontSize="small" /></IconButton>
      <Typography sx={{ minWidth: 26, textAlign: 'center', fontWeight: 600, fontSize: 14 }} aria-live="polite">{value}</Typography>
      <IconButton size={size} onClick={() => onChange(value + 1)} disabled={value >= max} aria-label={`Increase ${label} quantity`}><AddIcon fontSize="small" /></IconButton>
    </Stack>
  )
}

export default function CartDrawer() {
  const { items, count, total, drawerOpen, closeDrawer, updateQuantity, removeItem } = useCart()
  const progress = Math.min(100, (total / GIFT_AT) * 100)

  return (
    <Drawer anchor="right" open={drawerOpen} onClose={closeDrawer} slotProps={{ paper: { sx: { width: { xs: '100%', sm: 420 } } } }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }} role="dialog" aria-label="Your bag">
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 3, py: 2 }}>
          <Typography variant="h6" sx={{ fontFamily: 'var(--font-heading)', fontStyle: 'var(--heading-style)', fontWeight: 'var(--heading-weight)', color: 'var(--fuchsia)', fontSize: '1.45rem' }}>Your bag ({count})</Typography>
          <IconButton onClick={closeDrawer} aria-label="Close bag"><CloseIcon /></IconButton>
        </Box>
        <Box sx={{ px: 3, pb: 2 }}>
          <Typography variant="body2" sx={{ mb: 1 }}>
            {total >= GIFT_AT ? '🎁 You’ve unlocked a free mini gift!' : `You’re ${formatPrice(GIFT_AT - total)} away from a free mini gift`}
          </Typography>
          <LinearProgress variant="determinate" value={progress} aria-label="Progress to free gift"
            sx={{ height: 6, borderRadius: 999, bgcolor: palette.blush, '& .MuiLinearProgress-bar': { bgcolor: 'var(--fuchsia)', borderRadius: 999 } }} />
        </Box>
        <Divider />
        <Box sx={{ flexGrow: 1, overflowY: 'auto', px: 3, py: 2 }}>
          {items.length === 0 ? (
            <Box sx={{ textAlign: 'center', py: 8 }}>
              <Typography variant="h6">Your bag is empty</Typography>
              <Typography color="text.secondary" sx={{ mt: 0.5, mb: 3 }}>Let’s find you something lovely.</Typography>
              <Button variant="contained" component={RouterLink} to="/products" onClick={closeDrawer}>Shop now</Button>
            </Box>
          ) : (
            <Stack spacing={2.5}>
              {items.map((i) => (
                <Stack key={i.productId} direction="row" spacing={2}>
                  <Box component={RouterLink} to={`/products/${i.productId}`} onClick={closeDrawer} sx={{ width: 88, flexShrink: 0 }}>
                    <ProductImage src={i.imageUrl} alt={i.name} label={null} />
                  </Box>
                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Stack direction="row" sx={{ justifyContent: 'space-between', gap: 1 }}>
                      <Typography sx={{ fontWeight: 600, fontSize: 15, lineHeight: 1.3 }}>{i.name}</Typography>
                      <Typography sx={{ fontWeight: 600, fontSize: 15, whiteSpace: 'nowrap' }}>{formatPrice(Number(i.price) * i.quantity)}</Typography>
                    </Stack>
                    <Typography variant="body2" color="text.secondary">{i.brand}</Typography>
                    <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between', mt: 1 }}>
                      <QtyStepper value={i.quantity} max={i.stock} label={i.name} onChange={(q) => updateQuantity(i.productId, q)} />
                      <Button size="small" color="inherit" onClick={() => removeItem(i.productId)} sx={{ textDecoration: 'underline', px: 1 }}>Remove</Button>
                    </Stack>
                  </Box>
                </Stack>
              ))}
            </Stack>
          )}
        </Box>
        {items.length > 0 && (
          <Box sx={{ p: 3, borderTop: 1, borderColor: 'divider', bgcolor: palette.gray }}>
            <Stack direction="row" sx={{ justifyContent: 'space-between', mb: 0.5 }}>
              <Typography sx={{ fontWeight: 600 }}>Subtotal</Typography>
              <Typography sx={{ fontWeight: 700 }}>{formatPrice(total)}</Typography>
            </Stack>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Shipping is on us. Pay on delivery.</Typography>
            <Button fullWidth size="large" variant="contained" component={RouterLink} to="/cart" onClick={closeDrawer}>Checkout</Button>
          </Box>
        )}
      </Box>
    </Drawer>
  )
}
