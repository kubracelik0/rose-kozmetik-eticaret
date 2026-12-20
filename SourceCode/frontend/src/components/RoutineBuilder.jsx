import { useState } from 'react'
import { Link as RouterLink, useSearchParams } from 'react-router-dom'
import { Box, Typography, Button, ButtonBase, Skeleton, useTheme } from '@mui/material'
import ProductImage from './ProductImage'
import { palette } from '../theme/theme'
import { useCart } from '../context/CartContext'
import { useNotify } from '../context/SnackbarContext'

// GEÇİCİ: renk denemesi, adres çubuğunda ?routine=blush|cream|fuchsia|lilac. Biri seçilince diğer satırlar silinecek.
// Her renk bölümün CSS değişkenlerini yazar: --rt-bg zemin, --rt-small küçük yazılar, --rt-btn / --rt-btn-ink düğme
const ON_FUCHSIA = { '--fuchsia': '#fff', '--rt-small': '#fff', '--c-ink': '#fff', '--c-muted': '#fff', '--c-line': 'rgba(255,255,255,.4)', '--rt-btn': '#fff', '--rt-btn-hover': '#FBE3EA', '--rt-btn-ink': '#C4126A' }
const COLORS = {
  blush: { light: { '--rt-bg': '#FBE3EA', '--rt-small': '#B8125F', '--c-muted': '#5F5658', '--c-line': '#EFC6D3' }, dark: { '--rt-bg': '#3D2036' } },
  cream: { light: { '--rt-bg': '#FFFDF7', '--rt-small': '#B8125F' }, dark: { '--rt-bg': '#2B2126' } },
  fuchsia: { light: { '--rt-bg': '#E0197A', ...ON_FUCHSIA }, dark: { '--rt-bg': '#9C1156', ...ON_FUCHSIA } },
  lilac: { light: { '--rt-bg': '#EBDDF7', '--rt-small': '#B8125F', '--c-muted': '#5C5563', '--c-line': '#D3BDE6' }, dark: { '--rt-bg': '#35274F' } },
}

// Adımlar katalogdaki gerçek ürünlerle eşleşir; uygun ürünü olmayan adım hiç gösterilmez
const ROUTINES = {
  morning: {
    label: 'Morning',
    line: 'Five little things before coffee.',
    steps: [
      { key: 'tone', label: 'Tone', category: 'Skincare', match: /toner/i },
      { key: 'serum', label: 'Brighten', category: 'Skincare', match: /serum/i },
      { key: 'cream', label: 'Moisturise', category: 'Skincare', match: /\bcream\b|moisturi/i },
      { key: 'spf', label: 'Protect', category: 'Skincare', match: /sunscreen|spf/i },
      { key: 'scent', label: 'Spritz', category: 'Fragrance', match: /./ },
    ],
  },
  night: {
    label: 'Night',
    line: 'Phone down, hair up. This hour is yours.',
    steps: [
      { key: 'wash', label: 'Wash', category: 'Haircare', match: /shampoo/i },
      { key: 'mask', label: 'Mask', category: 'Haircare', match: /\bmask\b/i },
      { key: 'tone', label: 'Tone', category: 'Skincare', match: /toner/i },
      { key: 'cream', label: 'Moisturise', category: 'Skincare', match: /\bcream\b|moisturi/i },
      { key: 'hair', label: 'Smooth', category: 'Haircare', match: /\boil\b|leave.?in/i },
    ],
  },
}

// Her adım için bir ürün: stokta olanlar önce, sonra en ucuzu
const productFor = (step, products) => products
  .filter((p) => p.categoryName === step.category && step.match.test(p.name))
  .sort((a, b) => (a.stock <= 0) - (b.stock <= 0) || a.price - b.price)[0]

// İnce altı çizili iki sekme; çizgi seçilenin altına kayar
function ModeToggle({ mode, onChange }) {
  return (
    <Box role="group" aria-label="Time of day" sx={{ position: 'relative', display: 'inline-grid', gridTemplateColumns: '112px 112px', borderBottom: `1px solid ${palette.line}` }}>
      {Object.entries(ROUTINES).map(([key, r]) => (
        <ButtonBase key={key} aria-pressed={mode === key} onClick={() => onChange(key)}
          sx={{ minHeight: 44, fontFamily: 'inherit', fontWeight: 600, fontSize: 15, color: mode === key ? 'var(--rt-small)' : palette.muted, transition: 'color .2s',
            '&:hover': { color: 'var(--rt-small)' }, '&.Mui-focusVisible': { outline: '2px solid var(--fuchsia)', outlineOffset: -2, borderRadius: '8px' } }}>
          {r.label}
        </ButtonBase>
      ))}
      <Box aria-hidden sx={{ position: 'absolute', left: 0, bottom: -1, width: '50%', height: 2, bgcolor: 'var(--fuchsia)', transform: mode === 'night' ? 'translateX(100%)' : 'none', transition: 'transform .35s ease' }} />
    </Box>
  )
}

const buttonSx = {
  '&&&&:not(.Mui-disabled)': { bgcolor: 'var(--rt-btn)', color: 'var(--rt-btn-ink)', '&:hover': { bgcolor: 'var(--rt-btn-hover)' } },
  '&.Mui-disabled': { color: palette.muted },
}

// Masaüstünde tek sıra, telefonda yana kayan sıra
const rowSx = {
  listStyle: 'none', m: 0, mx: { xs: -2, sm: -3, md: 0 }, px: { xs: 2, sm: 3, md: 0 }, py: 0,
  display: 'grid', gridAutoFlow: 'column', gridAutoColumns: { xs: '42%', sm: '28%', md: 'minmax(0, 1fr)' }, columnGap: { xs: 2, md: 4 },
  overflowX: { xs: 'auto', md: 'visible' }, scrollSnapType: { xs: 'x mandatory', md: 'none' }, scrollPaddingInline: { xs: '16px', sm: '24px' },
}

function Step({ number, step, product }) {
  const soldOut = product.stock <= 0
  return (
    <Box component="li" sx={{ minWidth: 0, scrollSnapAlign: 'start' }}>
      <Box component={RouterLink} to={`/products/${product.id}`}
        sx={{ display: 'block', textAlign: 'center', textDecoration: 'none', color: 'inherit', '&:hover img': { transform: 'translateY(-6px)' }, '&:hover .name': { color: 'var(--rt-small)' } }}>
        <ProductImage src={product.imageUrl} alt="" label={product.name} rounded={0} sx={{ opacity: soldOut ? 0.4 : 1 }} />
        <Typography sx={{ mt: 2, fontSize: 13, fontWeight: 600, color: 'var(--rt-small)' }}>
          {number} · {step.label}
          {soldOut && <Box component="span" sx={{ color: palette.muted, fontWeight: 500 }}> (sold out)</Box>}
        </Typography>
        <Typography className="name" sx={{ mt: 0.5, fontSize: 15, fontWeight: 500, lineHeight: 1.4, textWrap: 'balance', transition: 'color .2s' }}>{product.name}</Typography>
      </Box>
    </Box>
  )
}

export default function RoutineBuilder({ products, loading, error, onRetry }) {
  const { addItems, openDrawer } = useCart()
  const notify = useNotify()
  const themeMode = useTheme().palette.mode
  const [params] = useSearchParams()
  const colors = (COLORS[params.get('routine')] || COLORS.blush)[themeMode]
  const [mode, setMode] = useState(() => { const h = new Date().getHours(); return h >= 5 && h < 18 ? 'morning' : 'night' })

  const routine = ROUTINES[mode]
  const steps = routine.steps.map((step) => ({ step, product: productFor(step, products || []) })).filter((s) => s.product)
  const chosen = steps.filter((s) => s.product.stock > 0).map((s) => s.product)

  const handleAdd = () => {
    const added = addItems(chosen)
    if (!added) return notify('You already have all the stock of these in your bag', 'warning')
    notify(added < chosen.length ? `${added} of ${chosen.length} added. The rest are already at their stock limit.` : `${routine.label} routine is in your bag`)
    openDrawer()
  }

  if (!loading && !error && !Object.values(ROUTINES).some((r) => r.steps.some((s) => productFor(s, products || [])))) return null

  return (
    <Box component="section" aria-labelledby="routine-title"
      sx={{ '--rt-small': 'var(--fuchsia)', '--rt-btn': 'var(--fuchsia-fill)', '--rt-btn-hover': '#B8125F', '--rt-btn-ink': '#fff', ...colors,
        textAlign: 'center', color: palette.ink, py: { xs: 7, md: 9 },
        // Zemin sayfanın iki kenarına kadar uzanır, içerik kendi genişliğinde kalır
        borderImage: 'conic-gradient(var(--rt-bg) 0 0) fill 0 / 0 / 0 100vmax' }}>
      <Typography id="routine-title" variant="h3" component="h2" sx={{ fontSize: { xs: '1.9rem', md: '2.6rem' }, color: 'var(--fuchsia)' }}>Build your routine</Typography>
      <Typography sx={{ mt: 1, mb: 2, color: palette.muted }}>{routine.line}</Typography>
      <ModeToggle mode={mode} onChange={setMode} />

      {error ? (
        <Box role="alert" sx={{ pt: { xs: 4, md: 6 } }}>
          <Typography sx={{ mb: 2 }}>We couldn’t load the routine. {error}</Typography>
          <Button variant="contained" sx={buttonSx} onClick={onRetry}>Try again</Button>
        </Box>
      ) : (
        <>
          <Box sx={{ pt: { xs: 3, md: 5 }, pb: { xs: 4, md: 5 } }}>
            {loading ? (
              <Box role="status" aria-label="Loading routine" sx={{ ...rowSx, overflowX: { xs: 'hidden', md: 'visible' } }}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <Box key={i}>
                    <Skeleton variant="rounded" sx={{ width: '100%', height: 'auto', aspectRatio: '1 / 1' }} />
                    <Skeleton width="40%" sx={{ mx: 'auto', mt: 2 }} />
                    <Skeleton width="80%" sx={{ mx: 'auto' }} />
                  </Box>
                ))}
              </Box>
            ) : (
              <Box key={mode} component="ol" className="fade-in no-scrollbar" sx={rowSx}>
                {steps.map((s, i) => <Step key={s.step.key} number={i + 1} step={s.step} product={s.product} />)}
              </Box>
            )}
          </Box>
          <Button variant="contained" sx={buttonSx} size="large" disabled={loading || chosen.length === 0} onClick={handleAdd}>
            {!loading && chosen.length === 0 ? 'Sold out for now' : 'Add routine to bag'}
          </Button>
        </>
      )}
    </Box>
  )
}
