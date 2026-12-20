import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { Box, Typography, Button, ButtonBase, Skeleton, useTheme } from '@mui/material'
import ProductImage from './ProductImage'
import { Moon, Sparkle } from './Decor'
import { palette } from '../theme/theme'
import { useCart } from '../context/CartContext'
import { useNotify } from '../context/SnackbarContext'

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

// Ürünlerin altındaki renkli tezgâh: koyu temada sabah, gül rengine döner; gece her iki temada da gecedir
const SCENES = {
  morning: {
    '--r-counter': `linear-gradient(180deg, ${palette.butter} 0%, ${palette.peach} 100%)`,
    '--r-ink': palette.ink, '--r-title': 'var(--fuchsia)', '--r-dots': 'var(--fuchsia)',
  },
  dawn: {
    '--r-counter': 'linear-gradient(180deg, #4A2050 0%, #8E3F62 100%)',
    '--r-ink': '#FFF1F6', '--r-title': '#FFC2DA', '--r-dots': '#FFC2DA',
  },
  night: {
    '--r-counter': 'linear-gradient(180deg, #2A1E52 0%, #573A7C 100%)',
    '--r-ink': '#FBEFFA', '--r-title': '#FF9CCB', '--r-dots': '#FF9CCB',
  },
}

const STAGE = 224 // masaüstünde ürünlerin durduğu alanın yüksekliği
const COUNTER = STAGE - 12 // tezgâhın üst kenarı: ürünlerin altına denk gelir
const GOLD = '#FFC93C'

// Her adım için bir ürün: stokta olanlar önce, sonra en ucuzu
const productFor = (step, products) => products
  .filter((p) => p.categoryName === step.category && step.match.test(p.name))
  .sort((a, b) => (a.stock <= 0) - (b.stock <= 0) || a.price - b.price)[0]

function Sun({ sx }) {
  return (
    <Box component="svg" viewBox="0 0 120 120" aria-hidden sx={sx}>
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx="60" cy="16" r="13" fill={GOLD} transform={`rotate(${i * 30} 60 60)`} />
      ))}
      <circle cx="60" cy="60" r="43" fill="#FFDF6B" />
    </Box>
  )
}

function ModeToggle({ mode, onChange }) {
  return (
    <Box role="group" aria-label="Time of day" sx={{ position: 'relative', display: 'inline-grid', gridTemplateColumns: '1fr 1fr', border: `1.5px solid ${palette.ink}`, borderRadius: 999, p: 0.5 }}>
      <Box aria-hidden sx={{ position: 'absolute', top: 4, bottom: 4, left: 4, width: 'calc(50% - 4px)', borderRadius: 999, bgcolor: 'var(--fuchsia-fill)',
        transform: mode === 'night' ? 'translateX(100%)' : 'none', transition: 'transform .35s cubic-bezier(.3,1.3,.6,1)' }} />
      {Object.entries(ROUTINES).map(([key, r]) => (
        <ButtonBase key={key} aria-pressed={mode === key} onClick={() => onChange(key)}
          sx={{ position: 'relative', px: 2.75, minHeight: 44, borderRadius: 999, fontFamily: 'inherit', fontWeight: 700, fontSize: 15,
            color: mode === key ? '#fff' : palette.ink, transition: 'color .2s', '&.Mui-focusVisible': { outline: `2px solid ${palette.ink}`, outlineOffset: 3 } }}>
          {r.label}
        </ButtonBase>
      ))}
    </Box>
  )
}

function Step({ number, last, step, product }) {
  const soldOut = product.stock <= 0
  return (
    <Box component="li" className="fade-up" style={{ animationDelay: `${number * 70}ms` }}
      sx={{ position: 'relative', minWidth: 0, display: { xs: 'grid', md: 'block' }, gridTemplateColumns: '40px 92px minmax(0, 1fr)', columnGap: 1.5, alignItems: 'center', pb: { xs: last ? 0 : 3, md: 0 } }}>
      {/* telefonda adımları bağlayan noktalı yol */}
      {!last && <Box aria-hidden sx={{ display: { md: 'none' }, position: 'absolute', left: 18, top: 72, bottom: -20, borderLeft: '4px dotted var(--r-dots)' }} />}

      <Box sx={{ position: { md: 'absolute' }, top: STAGE - 4, left: '50%', ml: { md: '-20px' }, zIndex: 2, width: 40, height: 40, borderRadius: '50%', display: 'grid', placeItems: 'center',
        bgcolor: '#fff', color: '#E0197A', border: '3px solid #E0197A', fontFamily: 'var(--font-display)', fontSize: 19, lineHeight: 1 }}>
        {number}
      </Box>

      {/* tükenen ürün soluk görünür */}
      <Box component={RouterLink} to={`/products/${product.id}`} tabIndex={-1} aria-hidden
        sx={{ position: 'relative', display: 'block', height: { md: STAGE }, opacity: soldOut ? 0.4 : 1, '&:hover img': { transform: 'translateY(-6px)' } }}>
        <Box className="fade-in" sx={{ position: { md: 'absolute' }, bottom: -10, left: 0, right: 0, mx: 'auto', width: '100%', maxWidth: 214 }}>
          <ProductImage src={product.imageUrl} alt="" label={product.name} rounded={0} />
        </Box>
      </Box>

      <Box sx={{ pt: { md: 5.5 }, px: { md: 1 }, textAlign: { md: 'center' } }}>
        <Typography component="h3" sx={{ fontFamily: 'var(--font-script)', fontSize: '1.3rem', lineHeight: 1.5, color: 'var(--r-title)' }}>{step.label}</Typography>
        <Typography component={RouterLink} to={`/products/${product.id}`} aria-label={soldOut ? `${product.name}, sold out` : undefined}
          sx={{ display: 'block', fontWeight: 600, fontSize: 15, lineHeight: 1.3, textDecoration: 'none', color: 'inherit', '&:hover': { textDecoration: 'underline' } }}>
          {product.name}
        </Typography>
      </Box>
    </Box>
  )
}

export default function RoutineBuilder({ products, loading, error, onRetry }) {
  const { addItems, openDrawer } = useCart()
  const notify = useNotify()
  const dark = useTheme().palette.mode === 'dark'
  const [mode, setMode] = useState(() => { const h = new Date().getHours(); return h >= 5 && h < 18 ? 'morning' : 'night' })

  const routine = ROUTINES[mode]
  const steps = routine.steps.map((step) => ({ step, product: productFor(step, products || []) })).filter((s) => s.product)
  const chosen = steps.filter((s) => s.product.stock > 0).map((s) => s.product)
  const soldOut = steps.filter((s) => s.product.stock <= 0).map((s) => s.product.name)

  const handleAdd = () => {
    const added = addItems(chosen)
    if (!added) return notify('You already have all the stock of these in your bag', 'warning')
    notify(added < chosen.length ? `${added} of ${chosen.length} added. The rest are already at their stock limit.` : `${routine.label} routine is in your bag`)
    openDrawer()
  }

  if (!loading && !error && !Object.values(ROUTINES).some((r) => r.steps.some((s) => productFor(s, products || [])))) return null

  const night = mode === 'night'
  return (
    <Box component="section" aria-labelledby="routine-title" style={SCENES[dark && !night ? 'dawn' : mode]} sx={{ position: 'relative', overflow: 'hidden' }}>
      {/* güneş batar, ay doğar */}
      <Sun sx={{ position: 'absolute', width: { xs: 92, md: 160 }, right: { xs: 0, md: 48 }, top: { xs: 4, md: 8 }, transform: night ? 'translateY(120px)' : 'none', opacity: night ? 0 : 1, transition: 'transform .8s ease, opacity .5s' }} />
      <Box aria-hidden sx={{ position: 'absolute', right: { xs: 4, md: 60 }, top: { xs: 6, md: 12 }, transform: night ? 'none' : 'translateY(-120px)', opacity: night ? 1 : 0, transition: 'transform .8s ease, opacity .5s' }}>
        <Moon color={GOLD} sx={{ animation: 'none', display: 'block', width: { xs: 80, md: 136 }, height: { xs: 80, md: 136 } }} />
      </Box>
      {night && [[26, '50%', 20], [16, '60%', 96], [20, '72%', 36], [13, '42%', 126]].map(([size, left, top], i) => (
        <Sparkle key={left} size={size} color={GOLD} delay={i * 0.6} sx={{ position: 'absolute', left, top, display: { xs: 'none', md: 'block' } }} />
      ))}

      <Box sx={{ position: 'relative' }}>
        <Typography sx={{ fontFamily: 'var(--font-script)', fontSize: { xs: '1.05rem', md: '1.25rem' } }}>Find your thing</Typography>
        <Typography id="routine-title" variant="h3" component="h2" sx={{ fontSize: { xs: '2.1rem', md: '3.2rem' }, color: 'var(--fuchsia)', maxWidth: { xs: 220, sm: 'none' } }}>Build your routine</Typography>
        <Typography sx={{ mt: 1, mb: 2.5, maxWidth: { xs: 230, sm: 'none' } }}>{routine.line}</Typography>
        <ModeToggle mode={mode} onChange={setMode} />
      </Box>

      <Box sx={{ position: 'relative', mt: { xs: 3, md: error ? 4 : 0 }, color: 'var(--r-ink)' }}>
        {/* renkli tezgâh: masaüstünde ürünler üst kenarında durur, üstü sayfanın rengidir */}
        <Box aria-hidden sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, top: { xs: 0, md: error ? 0 : COUNTER }, background: 'var(--r-counter)', borderRadius: '28px' }} />
        {error ? (
          <Box role="alert" sx={{ position: 'relative', px: { xs: 2.5, sm: 4, md: 6 }, py: { xs: 5, md: 7 } }}>
            <Typography sx={{ fontWeight: 600, mb: 2 }}>The shelf is empty for a moment. {error}</Typography>
            <Button variant="contained" onClick={onRetry}>Try again</Button>
          </Box>
        ) : (
          <Box sx={{ position: 'relative', px: { xs: 2.5, sm: 4, md: 3 }, pt: { xs: 3, md: 0 }, pb: { xs: 4, md: 5 } }}>
            {loading ? (
              <Box role="status" aria-label="Loading routine" sx={{ display: 'grid', gridTemplateColumns: { md: 'repeat(5, 1fr)' }, gap: { xs: 2, md: 3 } }}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <Box key={i} sx={{ pt: { md: 6 } }}>
                    <Skeleton variant="rounded" sx={{ mx: 'auto', width: { xs: '100%', md: '55%' }, height: { xs: 92, md: COUNTER - 48 }, bgcolor: { xs: 'rgba(255,255,255,.4)', md: palette.pink } }} />
                    <Skeleton sx={{ display: { xs: 'none', md: 'block' }, mt: 7, height: 56, transform: 'none', bgcolor: 'rgba(255,255,255,.4)' }} />
                  </Box>
                ))}
              </Box>
            ) : (
              <Box key={mode} component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', md: `repeat(${steps.length}, minmax(0, 1fr))` } }}>
                {steps.map((s, i) => (
                  <Step key={s.step.key} number={i + 1} last={i === steps.length - 1} step={s.step} product={s.product} />
                ))}
              </Box>
            )}

            <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: { xs: 'stretch', sm: 'center' }, gap: 1.5, pt: { xs: 4, md: 5 }, textAlign: 'center' }}>
              <Button variant="contained" size="large" disabled={loading || chosen.length === 0} onClick={handleAdd}
                sx={{ '&.Mui-disabled': { bgcolor: 'rgba(255,255,255,.35)', color: 'var(--r-ink)' } }}>
                {!loading && chosen.length === 0 ? 'Sold out for now' : 'Add routine to bag'}
              </Button>
              <Box aria-live="polite" sx={{ '&:empty': { display: 'none' } }}>
                {soldOut.length > 0 && chosen.length > 0 && <Typography sx={{ fontSize: 14, textWrap: 'balance' }}>{soldOut.join(', ')} is sold out, so we left it out.</Typography>}
              </Box>
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  )
}
