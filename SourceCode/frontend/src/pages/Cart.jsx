import { useState } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import { Box, Typography, Button, Stack, Divider, TextField, Alert, Link } from '@mui/material'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined'
import api from '../api/axios'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useNotify } from '../context/SnackbarContext'
import { formatPrice, apiError } from '../utils/format'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import ProductImage from '../components/ProductImage'
import EmptyState from '../components/EmptyState'
import { QtyStepper } from '../components/CartDrawer'
import { palette } from '../theme/theme'

const Row = ({ label, value, bold }) => (
  <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
    <Typography sx={{ fontWeight: bold ? 700 : 400 }}>{label}</Typography>
    <Typography sx={{ fontWeight: bold ? 700 : 500 }}>{value}</Typography>
  </Stack>
)

export default function Cart() {
  const { items, total, count, updateQuantity, removeItem, clear } = useCart()
  const { user } = useAuth()
  const notify = useNotify()
  const navigate = useNavigate()
  const [address, setAddress] = useState('')
  const [touched, setTouched] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const addressError = touched && address.trim().length < 10

  const checkout = async () => {
    if (!user) {
      navigate('/login', { state: { from: '/cart' } })
      return
    }
    setTouched(true)
    if (address.trim().length < 10) return
    setSubmitting(true)
    setError('')
    try {
      const { data } = await api.post('/orders', {
        items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
        shippingAddress: address.trim(),
      })
      clear()
      notify(`Order #${data.id} placed — thank you!`)
      navigate('/orders')
    } catch (err) {
      setError(apiError(err))
    } finally {
      setSubmitting(false)
    }
  }

  if (items.length === 0) {
    return (
      <Page>
        <PageHeader title="Your bag" crumbs={[{ label: 'Bag' }]} />
        <EmptyState icon={<ShoppingBagOutlinedIcon />} title="Your bag is empty" text="Let’s find you something nice."
          action={<Button variant="contained" component={RouterLink} to="/products">Shop all</Button>} />
      </Page>
    )
  }

  return (
    <Page>
      <PageHeader title="Checkout" crumbs={[{ label: 'Checkout' }]} subtitle={`${count} ${count === 1 ? 'item' : 'items'} in your bag`} />
      <Box sx={{ display: 'grid', gap: { xs: 4, md: 6 }, gridTemplateColumns: { xs: '1fr', md: '1.6fr 1fr' }, alignItems: 'start' }}>
        <Box>
          {items.map((i, idx) => (
            <Box key={i.productId}>
              {idx > 0 && <Divider />}
              <Stack direction="row" spacing={2.5} sx={{ py: 2.5, alignItems: 'center' }}>
                <Box component={RouterLink} to={`/products/${i.productId}`} sx={{ width: { xs: 84, sm: 110 }, flexShrink: 0 }}>
                  <ProductImage src={i.imageUrl} alt={i.name} label={null} />
                </Box>
                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Typography variant="overline" color="text.secondary">{i.brand}</Typography>
                  <Typography component={RouterLink} to={`/products/${i.productId}`}
                    sx={{ display: 'block', fontWeight: 600, color: 'inherit', textDecoration: 'none' }}>{i.name}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1.25 }}>{formatPrice(i.price)} each</Typography>
                  <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                    <QtyStepper value={i.quantity} max={i.stock} label={i.name} onChange={(q) => updateQuantity(i.productId, q)} />
                    <Link component="button" variant="body2" color="text.secondary"
                      onClick={() => { removeItem(i.productId); notify('Removed from bag', 'info') }}>Remove</Link>
                  </Stack>
                </Box>
                <Typography sx={{ fontWeight: 600, display: { xs: 'none', sm: 'block' } }}>{formatPrice(Number(i.price) * i.quantity)}</Typography>
              </Stack>
            </Box>
          ))}
        </Box>

        <Box sx={{ p: { xs: 3, md: 4 }, borderRadius: 4, bgcolor: palette.gray, position: { md: 'sticky' }, top: { md: 96 } }}>
          <Typography variant="h5" sx={{ mb: 2.5 }}>Order summary</Typography>
          <Stack spacing={1.25}>
            <Row label="Subtotal" value={formatPrice(total)} />
            <Row label="Shipping" value="Free" />
            <Divider sx={{ my: 1 }} />
            <Row label="Total" value={formatPrice(total)} bold />
          </Stack>

          {user && (
            <TextField label="Shipping address" value={address} onChange={(e) => setAddress(e.target.value)}
              onBlur={() => setTouched(true)} fullWidth multiline minRows={3} required error={addressError}
              helperText={addressError ? 'Please enter your full address (at least 10 characters)' : ' '}
              sx={{ mt: 3, '& .MuiOutlinedInput-root': { bgcolor: 'background.paper' } }} slotProps={{ htmlInput: { maxLength: 500 } }} />
          )}
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          {!user && <Alert severity="info" sx={{ my: 2.5, bgcolor: palette.blush }}>Sign in to place your order — your bag is saved.</Alert>}
          <Button fullWidth size="large" variant="contained" onClick={checkout} loading={submitting}>
            {user ? `Place order — ${formatPrice(total)}` : 'Sign in to check out'}
          </Button>
          <Stack direction="row" spacing={1} sx={{ mt: 2, alignItems: 'center', justifyContent: 'center', color: 'text.secondary' }}>
            <LocalShippingOutlinedIcon fontSize="small" />
            <Typography variant="body2">Free shipping · Pay on delivery</Typography>
          </Stack>
        </Box>
      </Box>
    </Page>
  )
}
