import { useState } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import {
  Box, Typography, Button, Stack, IconButton, Card, CardContent, Divider, TextField, Alert, Paper,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import api from '../api/axios'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useNotify } from '../context/SnackbarContext'
import { formatPrice, apiError } from '../utils/format'
import PageHeader from '../components/PageHeader'
import ProductImage from '../components/ProductImage'
import EmptyState from '../components/EmptyState'

export default function Cart() {
  const { items, total, updateQuantity, removeItem, clear } = useCart()
  const { user } = useAuth()
  const notify = useNotify()
  const navigate = useNavigate()
  const [address, setAddress] = useState('')
  const [touched, setTouched] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  const addressError = touched && address.trim().length < 10

  const checkout = async () => {
    setTouched(true)
    if (!user) {
      navigate('/login', { state: { from: '/cart' } })
      return
    }
    if (address.trim().length < 10) return
    setSubmitting(true)
    setError('')
    try {
      const { data } = await api.post('/orders', {
        items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
        shippingAddress: address.trim(),
      })
      clear()
      notify(`Siparişin alındı! Sipariş no: #${data.id} 🎉`)
      navigate('/orders')
    } catch (err) {
      setError(apiError(err))
    } finally {
      setSubmitting(false)
    }
  }

  if (items.length === 0) {
    return (
      <>
        <PageHeader title="Sepetim" crumbs={[{ label: 'Sepetim' }]} />
        <EmptyState icon={<ShoppingBagOutlinedIcon />} title="Sepetin boş" text="Hadi biraz alışveriş yapalım!"
          action={<Button variant="contained" component={RouterLink} to="/products">Ürünleri Keşfet</Button>} />
      </>
    )
  }

  return (
    <>
      <PageHeader title="Sepetim" crumbs={[{ label: 'Sepetim' }]} subtitle={`${items.length} çeşit ürün`} />
      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' }, alignItems: 'start' }}>
        <Stack spacing={2}>
          {items.map((i) => (
            <Card key={i.productId}>
              <CardContent sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
                <Box component={RouterLink} to={`/products/${i.productId}`} sx={{ width: 88, flexShrink: 0, borderRadius: 3, overflow: 'hidden' }}>
                  <ProductImage src={i.imageUrl} alt={i.name} />
                </Box>
                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Typography variant="caption" color="text.secondary">{i.brand}</Typography>
                  <Typography sx={{ fontWeight: 600 }} noWrap>{i.name}</Typography>
                  <Typography color="primary.main">{formatPrice(i.price)}</Typography>
                </Box>
                <Stack direction="row" sx={{ alignItems: 'center' }}>
                  <IconButton size="small" aria-label={`${i.name} adedini azalt`} onClick={() => updateQuantity(i.productId, i.quantity - 1)} disabled={i.quantity <= 1}>
                    <RemoveIcon fontSize="small" />
                  </IconButton>
                  <Typography sx={{ minWidth: 24, textAlign: 'center' }}>{i.quantity}</Typography>
                  <IconButton size="small" aria-label={`${i.name} adedini artır`} onClick={() => updateQuantity(i.productId, i.quantity + 1)} disabled={i.quantity >= i.stock}>
                    <AddIcon fontSize="small" />
                  </IconButton>
                </Stack>
                <Typography sx={{ width: 100, textAlign: 'right', fontWeight: 600, display: { xs: 'none', sm: 'block' } }}>
                  {formatPrice(Number(i.price) * i.quantity)}
                </Typography>
                <IconButton aria-label={`${i.name} ürününü sepetten çıkar`} color="primary" onClick={() => { removeItem(i.productId); notify('Ürün sepetten çıkarıldı', 'info') }}>
                  <DeleteOutlinedIcon />
                </IconButton>
              </CardContent>
            </Card>
          ))}
        </Stack>

        <Paper sx={{ p: 3, borderRadius: 5, position: { md: 'sticky' }, top: { md: 88 } }}>
          <Typography variant="h6" color="primary.dark" gutterBottom>Sipariş Özeti</Typography>
          <Stack spacing={1}>
            <Stack direction="row" sx={{ justifyContent: 'space-between' }}><Typography>Ara toplam</Typography><Typography>{formatPrice(total)}</Typography></Stack>
            <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
              <Typography>Kargo</Typography>
              <Typography color="success.main">Ücretsiz</Typography>
            </Stack>
            <Divider />
            <Stack direction="row" sx={{ justifyContent: 'space-between' }}>
              <Typography variant="h6">Toplam</Typography>
              <Typography variant="h6" color="primary.main">{formatPrice(total)}</Typography>
            </Stack>
          </Stack>

          <TextField
            label="Teslimat adresi"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            onBlur={() => setTouched(true)}
            fullWidth
            multiline
            minRows={3}
            required
            error={addressError}
            helperText={addressError ? 'Lütfen açık adresini yaz (en az 10 karakter)' : ' '}
            sx={{ mt: 3 }}
            slotProps={{ htmlInput: { maxLength: 500 } }}
          />
          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
          {!user && <Alert severity="info" sx={{ mb: 2 }}>Siparişi tamamlamak için giriş yapmalısın.</Alert>}
          <Button fullWidth size="large" variant="contained" onClick={checkout} loading={submitting}>
            {user ? 'Siparişi Tamamla' : 'Giriş Yap ve Devam Et'}
          </Button>
          <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1, textAlign: 'center' }}>
            Ödeme kapıda yapılır.
          </Typography>
        </Paper>
      </Box>
    </>
  )
}
