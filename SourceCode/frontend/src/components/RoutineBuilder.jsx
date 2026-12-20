import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { Box, Typography, Button, ButtonBase, Chip, Skeleton, useTheme } from '@mui/material'
import ProductImage from './ProductImage'
import { Checker, Moon, Sparkle } from './Decor'
import { badgeFor } from './StockChip'
import { palette } from '../theme/theme'
import { formatPrice, LOW_STOCK } from '../utils/format'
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

// Koyu temada sabah, gün doğmadan önceki gül rengi gökyüzüne döner; gece her iki temada da gecedir
const SCENES = {
  morning: {
    '--r-sky': `linear-gradient(180deg, ${palette.butter} 0%, ${palette.peach} 100%)`,
    '--r-ink': palette.ink, '--r-title': 'var(--fuchsia)', '--r-shelf': palette.paper, '--r-dots': 'var(--fuchsia)',
  },
  dawn: {
    '--r-sky': 'linear-gradient(180deg, #4A2050 0%, #8E3F62 100%)',
    '--r-ink': '#FFF1F6', '--r-title': '#FFC2DA', '--r-shelf': '#F3C6D3', '--r-dots': '#FFC2DA',
  },
  night: {
    '--r-sky': 'linear-gradient(180deg, #2A1E52 0%, #573A7C 100%)',
    '--r-ink': '#FBEFFA', '--r-title': '#FF9CCB', '--r-shelf': '#CDB9EE', '--r-dots': '#FF9CCB',
  },
}

const STAGE = 224 // masaüstünde ürünlerin durduğu alanın yüksekliği
const SHELF = 30 // rafın üst yüzeyi

// Stokta olanlar önce, sonra ucuzdan pahalıya
const candidatesFor = (step, products) => products
  .filter((p) => p.categoryName === step.category && step.match.test(p.name))
  .sort((a, b) => (a.stock <= 0) - (b.stock <= 0) || a.price - b.price)

function Sun({ sx }) {
  return (
    <Box component="svg" viewBox="0 0 120 120" aria-hidden sx={sx}>
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx="60" cy="16" r="13" fill="#FFC93C" transform={`rotate(${i * 30} 60 60)`} />
      ))}
      <circle cx="60" cy="60" r="43" fill="#FFDF6B" />
    </Box>
  )
}

function ModeToggle({ mode, onChange }) {
  return (
    <Box role="group" aria-label="Time of day" sx={{ position: 'relative', display: 'inline-grid', gridTemplateColumns: '1fr 1fr', bgcolor: 'background.paper', borderRadius: 999, p: 0.5 }}>
      <Box aria-hidden sx={{ position: 'absolute', top: 4, bottom: 4, left: 4, width: 'calc(50% - 4px)', borderRadius: 999, bgcolor: 'var(--fuchsia-fill)',
        transform: mode === 'night' ? 'translateX(100%)' : 'none', transition: 'transform .35s cubic-bezier(.3,1.3,.6,1)' }} />
      {Object.entries(ROUTINES).map(([key, r]) => (
        <ButtonBase key={key} aria-pressed={mode === key} onClick={() => onChange(key)}
          sx={{ position: 'relative', px: 2.75, minHeight: 44, borderRadius: 999, fontFamily: 'inherit', fontWeight: 700, fontSize: 15,
            color: mode === key ? '#fff' : 'text.primary', transition: 'color .2s', '&.Mui-focusVisible': { outline: '2px solid var(--r-ink)', outlineOffset: 3 } }}>
          {r.label}
        </ButtonBase>
      ))}
    </Box>
  )
}

const smallButton = { minHeight: 36, py: 0, px: 1.5, fontSize: 13, whiteSpace: 'nowrap', color: 'var(--r-ink)', '&:hover': { bgcolor: 'rgba(224,25,122,.16)' } }

function Step({ number, last, step, product, options, included, onToggle, onSwap }) {
  const soldOut = product.stock <= 0
  const dimmed = soldOut || !included
  const badge = product.stock <= LOW_STOCK ? badgeFor(product) : null
  return (
    <Box component="li" className="fade-up" style={{ animationDelay: `${number * 70}ms` }}
      sx={{ position: 'relative', minWidth: 0, display: { xs: 'grid', md: 'block' }, gridTemplateColumns: '40px 92px minmax(0, 1fr)', columnGap: 1.5, alignItems: 'start', pb: { xs: last ? 0 : 4, md: 0 } }}>
      {/* telefonda adımları bağlayan noktalı yol */}
      {!last && <Box aria-hidden sx={{ display: { md: 'none' }, position: 'absolute', left: 18, top: 46, bottom: 6, borderLeft: '4px dotted var(--r-dots)' }} />}

      <Box sx={{ position: { md: 'absolute' }, top: STAGE - 8, left: '50%', ml: { md: '-20px' }, zIndex: 2, width: 40, height: 40, borderRadius: '50%', display: 'grid', placeItems: 'center',
        bgcolor: '#fff', color: '#E0197A', border: '3px solid #E0197A', fontFamily: 'var(--font-display)', fontSize: 19, lineHeight: 1 }}>
        {number}
      </Box>

      <Box component={RouterLink} to={`/products/${product.id}`} tabIndex={-1} aria-hidden
        sx={{ position: 'relative', display: 'block', height: { md: STAGE }, opacity: dimmed ? 0.4 : 1, transition: 'opacity .25s', '&:hover img': { transform: 'translateY(-6px)' } }}>
        <Box key={product.id} className="fade-in" sx={{ position: { md: 'absolute' }, bottom: -10, left: 0, right: 0, mx: 'auto', width: '100%', maxWidth: 214 }}>
          <ProductImage src={product.imageUrl} alt="" label={product.name} rounded={0} />
        </Box>
      </Box>

      <Box sx={{ pt: { md: 5.5 }, px: { md: 1 }, textAlign: { md: 'center' }, display: 'flex', flexDirection: 'column', alignItems: { xs: 'flex-start', md: 'center' } }}>
        <Typography component="h3" sx={{ fontFamily: 'var(--font-script)', fontSize: '1.3rem', lineHeight: 1.5, color: 'var(--r-title)' }}>{step.label}</Typography>
        <Typography component={RouterLink} to={`/products/${product.id}`}
          sx={{ fontWeight: 600, fontSize: 15, lineHeight: 1.3, textDecoration: 'none', color: 'inherit', minHeight: { md: '2.6em' }, '&:hover': { textDecoration: 'underline' } }}>
          {product.name}
        </Typography>
        <Typography sx={{ fontSize: 14, mt: 0.25 }}>{product.brand}</Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: { md: 'center' }, gap: 0.75, mt: 0.5, minHeight: 28 }}>
          <Typography sx={{ fontWeight: 700, fontSize: 15 }}>{formatPrice(product.price)}</Typography>
          {badge && <Chip size="small" label={badge.label} sx={badge.sx} />}
        </Box>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: { md: 'center' }, gap: 0.75, mt: 1 }}>
          {!soldOut && (
            <Button size="small" variant="outlined" onClick={onToggle} aria-pressed={included} aria-label={`${step.label}: ${product.name} in my routine`}
              sx={{ ...smallButton, borderColor: 'var(--r-ink)', borderStyle: included ? 'solid' : 'dashed' }}>
              {included ? '✓ In' : '+ Put back'}
            </Button>
          )}
          {options > 1 && <Button size="small" onClick={onSwap} aria-label={`Swap ${product.name} for another ${step.label.toLowerCase()} product`} sx={{ ...smallButton, textDecoration: 'underline' }}>Swap</Button>}
        </Box>
      </Box>
    </Box>
  )
}

export default function RoutineBuilder({ products, loading, error, onRetry }) {
  const { addItems, openDrawer } = useCart()
  const notify = useNotify()
  const dark = useTheme().palette.mode === 'dark'
  const [mode, setMode] = useState(() => { const h = new Date().getHours(); return h >= 5 && h < 18 ? 'morning' : 'night' })
  const [picks, setPicks] = useState({}) // 'night:hair' -> seçilen ürünün id'si
  const [skipped, setSkipped] = useState({}) // 'night:hair' -> true

  const routine = ROUTINES[mode]
  const steps = routine.steps.flatMap((step) => {
    const options = candidatesFor(step, products || [])
    if (!options.length) return []
    const id = `${mode}:${step.key}`
    return [{ id, step, options, product: options.find((p) => p.id === picks[id]) || options[0], included: !skipped[id] }]
  })
  const chosen = steps.filter((s) => s.included && s.product.stock > 0).map((s) => s.product)
  const soldOut = steps.filter((s) => s.product.stock <= 0).map((s) => s.product.name)
  const total = chosen.reduce((sum, p) => sum + Number(p.price), 0)

  const swap = ({ id, options, product }) =>
    setPicks((prev) => ({ ...prev, [id]: options[(options.indexOf(product) + 1) % options.length].id }))

  const handleAdd = () => {
    const added = addItems(chosen)
    if (!added) return notify('You already have all the stock of these in your bag', 'warning')
    notify(added < chosen.length ? `${added} of ${chosen.length} added. The rest are already at their stock limit.` : `${routine.label} routine is in your bag`)
    openDrawer()
  }

  if (!loading && !error && !Object.values(ROUTINES).some((r) => r.steps.some((s) => candidatesFor(s, products || []).length))) return null

  const night = mode === 'night'
  return (
    <Box component="section" aria-labelledby="routine-title" style={SCENES[dark && !night ? 'dawn' : mode]}
      sx={{ position: 'relative', overflow: 'hidden', borderRadius: { xs: 2, md: 3 }, background: 'var(--r-sky)', color: 'var(--r-ink)' }}>
      {/* gökyüzü: güneş batar, ay doğar */}
      <Sun sx={{ position: 'absolute', width: { xs: 92, md: 168 }, right: { xs: 14, md: 72 }, top: { xs: 18, md: 34 }, transform: night ? 'translateY(420px)' : 'none', opacity: night ? 0 : 1, transition: 'transform .8s ease, opacity .5s' }} />
      <Box aria-hidden sx={{ position: 'absolute', right: { xs: 18, md: 84 }, top: { xs: 20, md: 38 }, transform: night ? 'none' : 'translateY(-260px)', transition: 'transform .8s ease' }}>
        <Moon color="#FFF3B0" sx={{ animation: 'none', display: 'block', width: { xs: 80, md: 140 }, height: { xs: 80, md: 140 } }} />
      </Box>
      {night && [[26, '46%', 44], [16, '58%', 120], [20, '70%', 60], [13, '38%', 150]].map(([size, left, top], i) => (
        <Sparkle key={left} size={size} color="#FFF3B0" delay={i * 0.6} sx={{ position: 'absolute', left, top, display: { xs: 'none', md: 'block' } }} />
      ))}

      <Box sx={{ position: 'relative', px: { xs: 2.5, sm: 4, md: 6 }, pt: { xs: 4, md: 6 } }}>
        <Typography sx={{ fontFamily: 'var(--font-script)', fontSize: { xs: '1.05rem', md: '1.25rem' } }}>Find your thing</Typography>
        <Typography id="routine-title" variant="h3" component="h2" sx={{ fontSize: { xs: '2.1rem', md: '3.2rem' }, color: 'var(--r-title)', maxWidth: { xs: 220, sm: 'none' } }}>Build your routine</Typography>
        <Typography sx={{ mt: 1, mb: 2.5, maxWidth: { xs: 230, sm: 'none' } }}>{routine.line}</Typography>
        <ModeToggle mode={mode} onChange={setMode} />
      </Box>

      {error ? (
        <Box role="alert" sx={{ position: 'relative', px: { xs: 2.5, sm: 4, md: 6 }, py: { xs: 5, md: 7 } }}>
          <Typography sx={{ fontWeight: 600, mb: 2 }}>The shelf is empty for a moment. {error}</Typography>
          <Button variant="contained" onClick={onRetry}>Try again</Button>
        </Box>
      ) : (
        <>
          <Box sx={{ position: 'relative', mt: { xs: 4, md: -3 }, px: { xs: 2.5, sm: 4, md: 3 } }}>
            {/* damalı raf (masaüstü) */}
            <Box aria-hidden sx={{ display: { xs: 'none', md: 'block' }, position: 'absolute', left: 0, right: 0, top: STAGE - SHELF }}>
              <Box sx={{ height: SHELF, bgcolor: 'var(--r-shelf)' }} />
              <Checker size={12} />
            </Box>
            {loading ? (
              <Box role="status" aria-label="Loading routine" sx={{ display: 'grid', gridTemplateColumns: { md: 'repeat(5, 1fr)' }, gap: { xs: 2, md: 3 } }}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <Box key={i} sx={{ pt: { md: 6 } }}>
                    <Skeleton variant="rounded" sx={{ mx: 'auto', width: { xs: '100%', md: '55%' }, height: { xs: 92, md: STAGE - 60 }, bgcolor: 'rgba(255,255,255,.4)' }} />
                    <Skeleton sx={{ display: { xs: 'none', md: 'block' }, mt: 7, height: 120, transform: 'none', bgcolor: 'rgba(255,255,255,.4)' }} />
                  </Box>
                ))}
              </Box>
            ) : (
              <Box key={mode} component="ol" sx={{ position: 'relative', listStyle: 'none', m: 0, p: 0, display: 'grid', gridTemplateColumns: { xs: '1fr', md: `repeat(${steps.length}, minmax(0, 1fr))` } }}>
                {steps.map((s, i) => (
                  <Step key={s.id} number={i + 1} last={i === steps.length - 1} step={s.step} product={s.product} options={s.options.length} included={s.included}
                    onToggle={() => setSkipped((prev) => ({ ...prev, [s.id]: !prev[s.id] }))} onSwap={() => swap(s)} />
                ))}
              </Box>
            )}
          </Box>

          <Box sx={{ position: 'relative', display: 'flex', flexDirection: { xs: 'column', md: 'row' }, alignItems: { xs: 'stretch', md: 'center' }, justifyContent: 'space-between', gap: 2, px: { xs: 2.5, sm: 4, md: 6 }, pt: { xs: 4, md: 5 }, pb: { xs: 4, md: 5 } }}>
            <Box aria-live="polite">
              {!loading && (
                <>
                  <Typography sx={{ fontWeight: 800, letterSpacing: '-0.02em', fontSize: { xs: '1.8rem', md: '2.2rem' }, lineHeight: 1.1 }}>{formatPrice(total)}</Typography>
                  <Typography sx={{ fontSize: 15, mt: 0.5 }}>
                    {chosen.length} {chosen.length === 1 ? 'product' : 'products'} in your {mode} routine.
                    {soldOut.length > 0 && ` ${soldOut.join(', ')} is sold out, so we left it out.`}
                  </Typography>
                </>
              )}
            </Box>
            <Button variant="contained" size="large" disabled={loading || chosen.length === 0} onClick={handleAdd}
              sx={{ flexShrink: 0, '&.Mui-disabled': { bgcolor: 'rgba(255,255,255,.35)', color: 'var(--r-ink)' } }}>
              {!loading && chosen.length === 0 ? 'Pick at least one step' : 'Add routine to bag'}
            </Button>
          </Box>
        </>
      )}
    </Box>
  )
}
