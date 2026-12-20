import { useEffect, useState } from 'react'
import { useParams, useSearchParams, Link as RouterLink } from 'react-router-dom'
import { Box, Container, Typography, Button, Stack, Divider, Alert, TextField, Tabs, Tab, IconButton, Tooltip, Skeleton, ButtonBase } from '@mui/material'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import FavoriteIcon from '@mui/icons-material/Favorite'
import LocalShippingOutlinedIcon from '@mui/icons-material/LocalShippingOutlined'
import AutorenewIcon from '@mui/icons-material/Autorenew'
import EcoOutlinedIcon from '@mui/icons-material/SpaOutlined'
import api from '../api/axios'
import useApi from '../utils/useApi'
import { formatPrice, formatDate, apiError } from '../utils/format'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useWishlist } from '../context/WishlistContext'
import { useNotify } from '../context/SnackbarContext'
import PageHeader from '../components/PageHeader'
import ProductImage from '../components/ProductImage'
import StockChip from '../components/StockChip'
import EmptyState from '../components/EmptyState'
import ProductRow from '../components/ProductRow'
import { QtyStepper } from '../components/CartDrawer'
import ProductReviews from '../components/ProductReviews'
import Stars from '../components/Stars'
import { palette } from '../theme/theme'

function Questions({ productId, onCount }) {
  const { user } = useAuth()
  const notify = useNotify()
  const { data, loading, error, setData } = useApi(`/products/${productId}/questions`)
  const [text, setText] = useState('')
  const [sending, setSending] = useState(false)
  const tooShort = text.trim().length > 0 && text.trim().length < 5

  useEffect(() => {
    if (data) onCount?.(data.length)
  }, [data, onCount])

  const submit = async (e) => {
    e.preventDefault()
    if (text.trim().length < 5) return
    setSending(true)
    try {
      const { data: created } = await api.post(`/products/${productId}/questions`, { question: text.trim() })
      setData((list) => [created, ...(list || [])])
      setText('')
      notify('Question sent! We’ll answer soon 💌')
    } catch (err) {
      notify(apiError(err), 'error')
    } finally {
      setSending(false)
    }
  }

  return (
    <Box>
      {user ? (
        <Box component="form" onSubmit={submit} sx={{ mb: 4 }}>
          <TextField
            label="Ask a question about this product"
            value={text}
            onChange={(e) => setText(e.target.value)}
            fullWidth multiline minRows={2}
            error={tooShort}
            helperText={tooShort ? 'Please write at least 5 characters' : `${text.length}/1000`}
            slotProps={{ htmlInput: { maxLength: 1000 } }}
          />
          <Button type="submit" variant="contained" sx={{ mt: 1 }} disabled={text.trim().length < 5} loading={sending}>Ask question</Button>
        </Box>
      ) : (
        <Alert severity="info" icon={false} sx={{ mb: 4, bgcolor: palette.blush }}>
          Have a question? <RouterLink to="/login" state={{ from: `/products/${productId}` }}>Sign in</RouterLink> to ask.
        </Alert>
      )}

      {loading ? <Skeleton variant="rounded" height={90} /> : error ? <Alert severity="error">{error}</Alert> : data.length === 0 ? (
        <Typography color="text.secondary">No questions yet — be the first to ask!</Typography>
      ) : (
        <Stack divider={<Divider flexItem />} spacing={3}>
          {data.map((q) => (
            <Box key={q.id}>
              <Typography sx={{ fontWeight: 600 }}>Q: {q.question}</Typography>
              <Typography variant="caption" color="text.secondary">{q.askedBy} · {formatDate(q.askedAt)}</Typography>
              {q.answer ? (
                <Box sx={{ mt: 1.5, pl: 2, borderLeft: `3px solid ${palette.pink}` }}>
                  <Typography>{q.answer}</Typography>
                  <Typography variant="caption" color="text.secondary">Rosé Beauty team · {formatDate(q.answeredAt)}</Typography>
                </Box>
              ) : (
                <Typography variant="body2" color="text.secondary" sx={{ mt: 1, fontStyle: 'italic' }}>Waiting for an answer…</Typography>
              )}
            </Box>
          ))}
        </Stack>
      )}
    </Box>
  )
}

// GEÇİCİ: "You may also like" yazı tipi denemesi, adres çubuğunda ?ymal=script|italic|playfair. Biri seçilince diğerleri silinecek.
const TITLE_FONTS = {
  script: { sx: { fontFamily: 'var(--font-script)', fontWeight: 400, letterSpacing: 0, lineHeight: 1.5, fontSize: { xs: '1.6rem', md: '1.9rem' } } },
  italic: {
    href: 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght,SOFT@1,9..144,700,100&display=swap',
    sx: { fontFamily: 'var(--font-heading)', fontStyle: 'italic', fontWeight: 700, fontSize: { xs: '1.8rem', md: '2.2rem' } },
  },
  playfair: {
    href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@1,700&display=swap',
    sx: { fontFamily: '"Playfair Display", Georgia, serif', fontStyle: 'italic', fontWeight: 700, letterSpacing: 0, fontSize: { xs: '1.8rem', md: '2.2rem' } },
  },
}
function RelatedTitle() {
  const [params] = useSearchParams()
  const font = TITLE_FONTS[params.get('ymal')] || TITLE_FONTS.script
  return (
    <>
      {font.href && <link rel="stylesheet" href={font.href} />}
      <Typography variant="h4" component="h2" sx={{ mb: 4, ...font.sx }}>You may also like</Typography>
    </>
  )
}

export default function ProductDetail() {
  const { id } = useParams()
  return <ProductView key={id} id={id} />
}

function ProductView({ id }) {
  const { data: product, loading, error } = useApi(`/products/${id}`)
  useEffect(() => { document.title = product?.name ? `${product.name} | Rosé Beauty` : 'Rosé Beauty' }, [product?.name])
  const related = useApi(product?.categoryId ? `/products?categoryId=${product.categoryId}` : null, { skip: !product?.categoryId })
  const { addItem, items, openDrawer } = useCart()
  const wishlist = useWishlist()
  const notify = useNotify()
  const [qty, setQty] = useState(1)
  const [tab, setTab] = useState(0)
  const [qCount, setQCount] = useState(null)
  const [ratings, setRatings] = useState(null)

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 5 }}>
        <Box sx={{ display: 'grid', gap: 6, gridTemplateColumns: { xs: '1fr', md: '1.1fr 1fr' } }}>
          <Skeleton variant="rounded" sx={{ aspectRatio: '1', height: 'auto' }} />
          <Box><Skeleton width="40%" /><Skeleton height={60} /><Skeleton width="30%" /><Skeleton height={140} /></Box>
        </Box>
      </Container>
    )
  }
  if (error) {
    return (
      <Container maxWidth="md" sx={{ py: 6 }}>
        <EmptyState title="We couldn’t find that product" text={error}
          action={<Button variant="contained" component={RouterLink} to="/products">Back to shop</Button>} />
      </Container>
    )
  }

  const inCart = items.find((i) => i.productId === product.id)?.quantity ?? 0
  const available = product.stock - inCart
  const loved = wishlist.has(product.id)
  const others = (related.data || []).filter((p) => p.id !== product.id)

  const { averageRating, reviewCount } = ratings || product

  const showReviews = () => {
    setTab(3)
    document.getElementById('product-info')?.scrollIntoView({ behavior: 'smooth' })
  }

  const handleAdd = () => {
    const added = addItem(product, qty)
    if (added === 0) notify('You already have all our stock in your bag', 'warning')
    else {
      if (added < qty) notify(`Only ${added} more available — added to bag`, 'warning')
      openDrawer()
    }
    setQty(1)
  }

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }} className="fade-in">
      <PageHeader crumbs={[
        { label: 'Shop', to: '/products' },
        ...(product.categoryName ? [{ label: product.categoryName, to: `/products?category=${product.categoryId}` }] : []),
        { label: product.name },
      ]} />

      <Box sx={{ display: 'grid', gap: { xs: 4, md: 8 }, gridTemplateColumns: { xs: '1fr', md: '1.1fr 1fr' }, alignItems: 'start' }}>
        <Box sx={{ '&:hover img': { transform: 'scale(1.04)' } }}>
          <ProductImage src={product.imageUrl} alt={product.name} rounded={16} />
        </Box>

        <Box sx={{ position: { md: 'sticky' }, top: { md: 120 } }}>
          {product.bestseller && <Typography variant="overline" sx={{ bgcolor: 'var(--fuchsia-fill)', color: '#fff', px: 1.25, py: 0.25, borderRadius: 999 }}>Bestseller</Typography>}
          <Typography variant="h3" component="h1" sx={{ fontSize: { xs: '2rem', md: '2.8rem' }, mt: 1.5 }}>{product.name}</Typography>
          <Typography color="text.secondary" sx={{ mt: 0.5 }}>{product.brand} · {product.categoryName}</Typography>
          <ButtonBase onClick={showReviews} sx={{ mt: 1.25, borderRadius: 1, gap: 1 }}>
            {reviewCount > 0 ? (
              <>
                <Stars value={averageRating} size="medium" />
                <Typography component="span" variant="body2" sx={{ textDecoration: 'underline' }}>{averageRating.toFixed(1)} · {reviewCount} {reviewCount === 1 ? 'review' : 'reviews'}</Typography>
              </>
            ) : <Typography component="span" variant="body2" sx={{ textDecoration: 'underline' }}>Be the first to review</Typography>}
          </ButtonBase>
          <Stack direction="row" spacing={2} sx={{ alignItems: 'center', mt: 2.5 }}>
            <Typography sx={{ fontSize: '1.6rem', fontWeight: 700 }}>{formatPrice(product.price)}</Typography>
            <StockChip stock={product.stock} />
          </Stack>
          <Typography sx={{ mt: 2.5, fontSize: '1.05rem' }}>{product.description}</Typography>

          <Divider sx={{ my: 3.5 }} />

          {product.stock > 0 ? (
            <>
              <Typography variant="body2" sx={{ fontWeight: 600, mb: 1 }}>Quantity</Typography>
              <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                <QtyStepper value={qty} max={Math.max(1, available)} onChange={setQty} label={product.name} size="medium" />
                <Button variant="contained" size="large" onClick={handleAdd} disabled={available <= 0}
                  sx={{ flexGrow: 1,
                    '&&&&:not(.Mui-disabled)': { bgcolor: palette.checker, color: palette.ink, '&:hover': { bgcolor: `color-mix(in srgb, ${palette.checker} 88%, var(--fuchsia))` } },
                    '&.Mui-focusVisible': { outline: '2px solid var(--fuchsia)', outlineOffset: 3 } }}>
                  Add to bag
                </Button>
                <Tooltip title={loved ? 'Remove from wishlist' : 'Save to wishlist'}>
                  <IconButton onClick={() => notify(wishlist.toggle(product.id) ? 'Saved to your wishlist ♡' : 'Removed from wishlist', 'info')}
                    aria-pressed={loved} aria-label="Toggle wishlist" sx={{ border: 1, borderColor: 'divider', width: 50, height: 50 }}>
                    {loved ? <FavoriteIcon sx={{ color: 'var(--fuchsia)' }} /> : <FavoriteBorderIcon />}
                  </IconButton>
                </Tooltip>
              </Stack>
              {inCart > 0 && <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>{inCart} already in your bag.</Typography>}
            </>
          ) : (
            <Alert severity="warning">This one’s sold out right now. Check back soon!</Alert>
          )}

          <Stack spacing={1.25} sx={{ mt: 3.5, bgcolor: palette.gray, borderRadius: 3, p: 2.5 }}>
            {[
              [<LocalShippingOutlinedIcon key="s" fontSize="small" />, 'Free shipping, pay on delivery'],
              [<AutorenewIcon key="r" fontSize="small" />, '14-day easy returns'],
              [<EcoOutlinedIcon key="e" fontSize="small" />, 'Handpicked by the Rosé team'],
            ].map(([icon, text]) => (
              <Stack key={text} direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>{icon}<Typography variant="body2">{text}</Typography></Stack>
            ))}
          </Stack>
        </Box>
      </Box>

      <Box id="product-info" sx={{ mt: { xs: 6, md: 10 }, scrollMarginTop: 90 }}>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} aria-label="Product information" sx={{ borderBottom: 1, borderColor: 'divider' }} variant="scrollable">
          <Tab label="Description" id="tab-0" aria-controls="panel-0" />
          <Tab label="How to use" id="tab-1" aria-controls="panel-1" />
          <Tab label={`Q&A${qCount != null ? ` (${qCount})` : ''}`} id="tab-2" aria-controls="panel-2" />
          <Tab label={`Reviews (${reviewCount})`} id="tab-3" aria-controls="panel-3" />
        </Tabs>
        <Box role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} sx={{ py: 4, maxWidth: 760 }}>
          {tab === 0 && <Typography sx={{ fontSize: '1.05rem' }}>{product.description || 'No description yet.'}</Typography>}
          {tab === 1 && <Typography sx={{ fontSize: '1.05rem' }}>{product.howToUse || 'Apply as needed. Love it daily.'}</Typography>}
          <Box sx={{ display: tab === 2 ? 'block' : 'none' }}>
            <Questions productId={product.id} onCount={setQCount} />
          </Box>
          <Box sx={{ display: tab === 3 ? 'block' : 'none' }}>
            <ProductReviews productId={product.id} onSummary={setRatings} />
          </Box>
        </Box>
      </Box>

      {others.length > 0 && (
        <Box sx={{ mt: { xs: 4, md: 8 } }}>
          <RelatedTitle />
          <ProductRow products={others} label="Related products" />
        </Box>
      )}
    </Container>
  )
}
