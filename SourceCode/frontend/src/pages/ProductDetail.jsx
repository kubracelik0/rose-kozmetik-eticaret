import { useState } from 'react'
import { useParams, Link as RouterLink } from 'react-router-dom'
import {
  Box, Typography, Button, Stack, IconButton, Divider, Alert, TextField, Card, CardContent, Chip, Paper,
} from '@mui/material'
import AddIcon from '@mui/icons-material/Add'
import RemoveIcon from '@mui/icons-material/Remove'
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart'
import QuestionAnswerOutlinedIcon from '@mui/icons-material/QuestionAnswerOutlined'
import SentimentDissatisfiedIcon from '@mui/icons-material/SentimentDissatisfied'
import api from '../api/axios'
import useApi from '../utils/useApi'
import { formatPrice, formatDate, apiError } from '../utils/format'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useNotify } from '../context/SnackbarContext'
import PageHeader from '../components/PageHeader'
import ProductImage from '../components/ProductImage'
import StockChip from '../components/StockChip'
import Loading from '../components/Loading'
import EmptyState from '../components/EmptyState'

function QuantityPicker({ value, max, onChange }) {
  return (
    <Stack direction="row" sx={{ alignItems: 'center', border: 1, borderColor: 'primary.light', borderRadius: 999 }}>
      <IconButton aria-label="Adedi azalt" onClick={() => onChange(value - 1)} disabled={value <= 1} color="primary">
        <RemoveIcon />
      </IconButton>
      <Typography sx={{ minWidth: 32, textAlign: 'center', fontWeight: 600 }} aria-live="polite">{value}</Typography>
      <IconButton aria-label="Adedi artır" onClick={() => onChange(value + 1)} disabled={value >= max} color="primary">
        <AddIcon />
      </IconButton>
    </Stack>
  )
}

function Questions({ productId }) {
  const { user } = useAuth()
  const notify = useNotify()
  const { data, loading, error, setData } = useApi(`/products/${productId}/questions`)
  const [text, setText] = useState('')
  const [sending, setSending] = useState(false)
  const tooShort = text.trim().length > 0 && text.trim().length < 5

  const submit = async (e) => {
    e.preventDefault()
    if (text.trim().length < 5) return
    setSending(true)
    try {
      const { data: created } = await api.post(`/products/${productId}/questions`, { question: text.trim() })
      setData((list) => [created, ...(list || [])])
      setText('')
      notify('Sorun iletildi, en kısa sürede cevaplanacak 💌')
    } catch (err) {
      notify(apiError(err), 'error')
    } finally {
      setSending(false)
    }
  }

  return (
    <Box component="section" aria-labelledby="soru-cevap" sx={{ mt: 6 }}>
      <Typography id="soru-cevap" variant="h5" component="h2" color="primary.dark" sx={{ mb: 2 }}>
        Soru & Cevap
      </Typography>

      {user ? (
        <Paper component="form" onSubmit={submit} sx={{ p: 2, mb: 3, borderRadius: 4 }}>
          <TextField
            label="Bu ürünle ilgili sorunu yaz"
            value={text}
            onChange={(e) => setText(e.target.value)}
            fullWidth
            multiline
            minRows={2}
            error={tooShort}
            helperText={tooShort ? 'Soru en az 5 karakter olmalı' : `${text.length}/1000`}
            slotProps={{ htmlInput: { maxLength: 1000 } }}
          />
          <Box sx={{ textAlign: 'right', mt: 1 }}>
            <Button type="submit" variant="contained" disabled={sending || text.trim().length < 5} loading={sending}>
              Soruyu Gönder
            </Button>
          </Box>
        </Paper>
      ) : (
        <Alert severity="info" sx={{ mb: 3 }}>
          Soru sormak için <RouterLink to="/login">giriş yap</RouterLink>.
        </Alert>
      )}

      {loading ? <Loading /> : error ? <Alert severity="error">{error}</Alert> : data.length === 0 ? (
        <EmptyState icon={<QuestionAnswerOutlinedIcon />} title="Henüz soru sorulmamış" text="İlk soruyu sen sor!" />
      ) : (
        <Stack spacing={2}>
          {data.map((q) => (
            <Card key={q.id} variant="outlined" sx={{ boxShadow: 'none' }}>
              <CardContent>
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 1 }}>
                  <Chip size="small" label="S" color="primary" />
                  <Typography sx={{ fontWeight: 600 }}>{q.question}</Typography>
                </Stack>
                <Typography variant="caption" color="text.secondary">{q.askedBy} · {formatDate(q.askedAt)}</Typography>
                <Divider sx={{ my: 1.5 }} />
                {q.answer ? (
                  <Stack direction="row" spacing={1} sx={{ alignItems: 'flex-start' }}>
                    <Chip size="small" label="C" color="secondary" />
                    <Box>
                      <Typography>{q.answer}</Typography>
                      <Typography variant="caption" color="text.secondary">Rosé Beauty · {formatDate(q.answeredAt)}</Typography>
                    </Box>
                  </Stack>
                ) : (
                  <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>Cevap bekleniyor...</Typography>
                )}
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}
    </Box>
  )
}

export default function ProductDetail() {
  const { id } = useParams()
  const { data: product, loading, error } = useApi(`/products/${id}`)
  const { addItem, items } = useCart()
  const notify = useNotify()
  const [qty, setQty] = useState(1)

  if (loading) return <Loading />
  if (error) {
    return (
      <EmptyState icon={<SentimentDissatisfiedIcon />} title="Ürün bulunamadı" text={error}
        action={<Button variant="contained" component={RouterLink} to="/products">Ürünlere dön</Button>} />
    )
  }

  const inCart = items.find((i) => i.productId === product.id)?.quantity ?? 0
  const available = product.stock - inCart

  const handleAdd = () => {
    const added = addItem(product, qty)
    if (added === 0) notify('Bu üründen stokta daha fazla yok', 'warning')
    else if (added < qty) notify(`Stok sınırı nedeniyle ${added} adet eklendi`, 'warning')
    else notify(`${added} adet sepete eklendi 💗`)
    setQty(1)
  }

  return (
    <>
      <PageHeader
        title=""
        crumbs={[
          { label: 'Ürünler', to: '/products' },
          ...(product.categoryName ? [{ label: product.categoryName, to: `/products?category=${product.categoryId}` }] : []),
          { label: product.name },
        ]}
      />
      <Box sx={{ display: 'grid', gap: { xs: 3, md: 6 }, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' } }}>
        <Box sx={{ borderRadius: 6, overflow: 'hidden', boxShadow: '0 12px 32px rgba(233,30,140,.12)' }}>
          <ProductImage src={product.imageUrl} alt={product.name} />
        </Box>
        <Stack spacing={2}>
          <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 2 }}>{product.brand}</Typography>
          <Typography variant="h4" component="h1" color="primary.dark" sx={{ mt: '0 !important' }}>{product.name}</Typography>
          <Stack direction="row" spacing={2} sx={{ alignItems: 'center' }}>
            <Typography variant="h4" color="primary.main" sx={{ fontWeight: 700 }}>{formatPrice(product.price)}</Typography>
            <StockChip stock={product.stock} size="medium" />
          </Stack>
          {product.description && <Typography color="text.secondary" sx={{ lineHeight: 1.8 }}>{product.description}</Typography>}
          <Divider />
          {product.stock > 0 ? (
            <>
              <Stack direction="row" spacing={2} sx={{ alignItems: 'center', flexWrap: 'wrap', rowGap: 2 }}>
                <QuantityPicker value={qty} max={Math.max(1, available)} onChange={setQty} />
                <Button variant="contained" size="large" startIcon={<AddShoppingCartIcon />} onClick={handleAdd}
                  disabled={available <= 0} sx={{ flexGrow: 1 }}>
                  Sepete Ekle
                </Button>
              </Stack>
              {inCart > 0 && (
                <Typography variant="body2" color="text.secondary">
                  Sepetinde bu üründen {inCart} adet var. <RouterLink to="/cart">Sepete git</RouterLink>
                </Typography>
              )}
            </>
          ) : (
            <Alert severity="warning">Bu ürün şu an stokta yok.</Alert>
          )}
        </Stack>
      </Box>
      <Questions productId={product.id} />
    </>
  )
}
