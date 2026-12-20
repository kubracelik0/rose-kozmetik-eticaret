import { Link as RouterLink } from 'react-router-dom'
import { Box, Container, Typography, Button, Alert, Skeleton } from '@mui/material'
import useApi from '../utils/useApi'
import ProductRow from '../components/ProductRow'
import ProductGrid from '../components/ProductGrid'
import Reveal from '../components/Reveal'
import RoutineBuilder from '../components/RoutineBuilder'
import { NewsletterForm } from '../components/Footer'
import { palette } from '../theme/theme'
import { Sparkle, Moon, Checker } from '../components/Decor'

function TypeHero() {
  const blob = (bg, s) => ({ position: 'absolute', borderRadius: '50%', bgcolor: bg, filter: 'blur(2px)', opacity: 0.9, ...s })
  return (
    <Box component="section" aria-label="Welcome" sx={{ position: 'relative', overflow: 'hidden',
      background: `radial-gradient(ellipse at 50% 45%, ${palette.paper} 0%, ${palette.blush} 45%, ${palette.pink} 100%)`,
      minHeight: { xs: 560, md: 620, lg: 650 }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {/* pastel blobs */}
      <Box aria-hidden sx={blob(palette.butter, { width: { xs: 120, md: 220 }, height: { xs: 120, md: 220 }, top: { xs: -40, md: -60 }, left: { xs: -40, md: '4%' } })} />
      <Box aria-hidden sx={blob(palette.lilac, { width: { xs: 140, md: 260 }, height: { xs: 140, md: 260 }, bottom: { xs: -60, md: -90 }, right: { xs: -50, md: '6%' } })} />
      <Box aria-hidden sx={blob(palette.baby, { width: { xs: 70, md: 120 }, height: { xs: 70, md: 120 }, bottom: { xs: 40, md: 70 }, left: { xs: -20, md: '12%' } })} />
      <Box aria-hidden sx={blob(palette.mint, { width: { xs: 60, md: 100 }, height: { xs: 60, md: 100 }, top: { xs: 30, md: 60 }, right: { xs: -10, md: '14%' } })} />
      {/* sparkles & moons */}
      <Sparkle size={36} sx={{ position: 'absolute', top: { xs: 34, md: 70 }, left: { xs: '18%', md: '18%' } }} />
      <Moon size={28} delay={0.8} sx={{ position: 'absolute', top: { xs: 60, md: 48 }, right: { xs: '16%', md: '24%' } }} />
      <Sparkle size={18} delay={1.4} sx={{ position: 'absolute', top: { xs: 88, md: 200 }, left: { xs: '5%', md: '9%' } }} />
      <Sparkle size={24} delay={2} sx={{ position: 'absolute', bottom: { xs: 70, md: 110 }, right: { xs: '8%', md: '17%' } }} />
      <Moon size={20} delay={1.1} sx={{ position: 'absolute', bottom: { xs: 30, md: 60 }, left: { xs: '30%', md: '26%' } }} />
      <Sparkle size={14} delay={2.6} sx={{ position: 'absolute', top: { md: 260 }, right: { md: '8%' }, display: { xs: 'none', md: 'block' } }} />
      <Sparkle size={16} delay={0.3} sx={{ position: 'absolute', bottom: { md: 200 }, left: { md: '5%' }, display: { xs: 'none', md: 'block' } }} />

      <Box className="fade-up" sx={{ position: 'relative', textAlign: 'center', px: 3, py: { xs: 7, md: 9 } }}>
        <Typography variant="h1" sx={{ fontSize: { xs: '2.9rem', sm: '4.6rem', md: '6rem', lg: '7rem' }, color: 'var(--fuchsia)', textShadow: '0 4px 0 var(--c-sticker)' }}>
          Every girl has a<Box component="br" sx={{ display: { xs: 'none', sm: 'inline' } }} /> glow-up power!
        </Typography>
        <Typography sx={{ fontFamily: 'var(--font-script)', fontSize: { xs: '1.6rem', md: '2.4rem' }, color: palette.ink, mt: { xs: 2, md: 2.5 } }}>
          — or maybe more
        </Typography>
      </Box>
    </Box>
  )
}

const VALUES = [
  { title: 'Handpicked', text: 'Only products we truly love.' },
  { title: 'Made for your skin', text: 'Take the quiz and find your match.' },
  { title: 'Easy returns', text: 'Changed your mind? You have 14 days.' },
  { title: 'Free shipping', text: 'On every single order, always.' },
]

const REVIEWS = [
  { name: 'Elif K.', product: 'La Mer The Moisturizing Fresh Cream', text: 'My skin has never felt this bouncy. I wake up looking like I actually slept 8 hours.' },
  { name: 'Maya S.', product: 'Charlotte Tilbury Matte Revolution Lipstick', text: 'Finally a matte lipstick that doesn’t feel like sandpaper. The colour lasts through coffee.' },
  { name: 'Zeynep A.', product: 'Fresh Rose Deep Hydration Facial Toner', text: 'My evening ritual now. It smells like a garden after rain.' },
]

function SectionTitle({ eyebrow, title, action }) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', mb: { xs: 3, md: 4 }, gap: 2 }}>
      <Box>
        {eyebrow && <Typography sx={{ fontFamily: 'var(--font-script)', color: 'text.secondary', fontSize: { xs: '1rem', md: '1.15rem' } }}>{eyebrow}</Typography>}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25 }}>
          <Typography variant="h3" component="h2" sx={{ fontSize: { xs: '1.9rem', md: '2.6rem' }, color: 'var(--fuchsia)' }}>{title}</Typography>
          <Sparkle size={22} delay={0.4} />
        </Box>
      </Box>
      {action}
    </Box>
  )
}

export default function Home() {
  const products = useApi('/products')
  const list = products.data || []
  const bestsellers = list.filter((p) => p.bestseller && p.stock > 0)
  const fresh = list.slice(0, 8)

  return (
    <>
      {/* HERO */}
      <TypeHero />
      <Checker />

      <Box sx={{ pb: { xs: 3, md: 5 } }}>
      <Container maxWidth="lg">
        {/* BESTSELLERS */}
        <Box component="section" sx={{ pt: { xs: 7, md: 11 } }}>
          <Reveal><SectionTitle eyebrow="Fan favourites" title="Bestsellers" action={<Button component={RouterLink} to="/products" color="inherit" sx={{ textDecoration: 'underline', display: { xs: 'none', md: 'inline-flex' }, mr: 14 }}>Shop all</Button>} /></Reveal>
          {products.loading ? <Skeleton variant="rounded" height={360} /> : products.error ? <Alert severity="error">{products.error}</Alert> : (
            <ProductRow products={bestsellers.length ? bestsellers : list.slice(0, 6)} label="Bestsellers" />
          )}
        </Box>

        {/* SKIN QUIZ */}
        <Reveal>
          <Box component="section" aria-labelledby="quiz-promo" sx={{ position: 'relative', mt: { xs: 8, md: 12 }, border: `2px solid ${palette.checker}`, borderRadius: '28px', px: { xs: 2.5, md: 8 }, py: { xs: 5, md: 6 }, textAlign: 'center' }}>
            <Sparkle size={34} sx={{ position: 'absolute', top: -18, left: { xs: 28, md: 72 } }} />
            <Moon size={28} delay={0.7} sx={{ position: 'absolute', top: { xs: 16, md: 44 }, right: { xs: 16, md: 110 } }} />
            <Sparkle size={20} delay={1.4} sx={{ position: 'absolute', bottom: -11, right: { xs: 40, md: 150 } }} />
            <Typography sx={{ fontFamily: 'var(--font-script)', fontSize: { xs: '1.1rem', md: '1.35rem' } }}>Dry? Oily? Dramatic?</Typography>
            <Typography id="quiz-promo" variant="h2" sx={{ fontSize: { xs: '2.1rem', md: '3.2rem' }, color: 'var(--fuchsia)', my: 1.5 }}>Find your skin type</Typography>
            <Typography sx={{ maxWidth: 440, mx: 'auto', mb: 3.5 }}>Take our 1-minute quiz and get a little shelf of products picked just for you.</Typography>
            <Button variant="contained" size="large" component={RouterLink} to="/skin-quiz">Take the quiz ✦</Button>
          </Box>
        </Reveal>

        {/* ROUTINE */}
        <Reveal sx={{ pt: { xs: 8, md: 12 } }}>
          <RoutineBuilder products={products.data} loading={products.loading} error={products.error} onRetry={products.reload} />
        </Reveal>

        {/* NEW IN */}
        <Box component="section" sx={{ pt: { xs: 8, md: 12 } }}>
          <Reveal><SectionTitle eyebrow="The full lineup" title="New in" action={<Button component={RouterLink} to="/products" color="inherit" sx={{ textDecoration: 'underline' }}>View all</Button>} /></Reveal>
          {products.data && <ProductGrid products={fresh} />}
        </Box>

        {/* REVIEWS */}
        <Box id="reviews" component="section" sx={{ pt: { xs: 8, md: 12 } }}>
          <Reveal><SectionTitle eyebrow="Real talk" title="What people are saying" /></Reveal>
          <Box sx={{ display: 'grid', gap: { xs: 2, md: 3 }, gridTemplateColumns: { xs: '1fr', md: 'repeat(3, 1fr)' } }}>
            {REVIEWS.map((r, i) => (
              <Reveal key={r.name} delay={i * 100}>
                <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 3.5, p: { xs: 3, md: 4 }, height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <Typography aria-label="5 out of 5 stars" sx={{ letterSpacing: 2, mb: 1.5 }}>★★★★★</Typography>
                  <Typography sx={{ fontSize: '1.15rem', fontWeight: 500, letterSpacing: '-0.01em', flexGrow: 1 }}>“{r.text}”</Typography>
                  <Typography variant="body2" sx={{ mt: 3, fontWeight: 600 }}>{r.name}</Typography>
                  <Typography variant="body2" color="text.secondary">on {r.product}</Typography>
                </Box>
              </Reveal>
            ))}
          </Box>
        </Box>

        {/* NEWSLETTER */}
        <Reveal>
          <Box component="section" sx={{ mt: { xs: 8, md: 12 }, bgcolor: palette.pink, borderRadius: 5, px: { xs: 3, md: 8 }, py: { xs: 6, md: 8 },
            display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', md: '1.2fr 1fr' }, alignItems: 'center' }}>
            <Box>
              <Typography variant="h3" component="h2" sx={{ fontSize: { xs: '2rem', md: '2.8rem' }, color: 'var(--fuchsia)' }}>Get 10% off your first order <Sparkle size={26} sx={{ verticalAlign: 'middle' }} /></Typography>
              <Typography sx={{ mt: 1 }}>Join the list for early drops, skin tips and the occasional treat.</Typography>
            </Box>
            <NewsletterForm dark />
          </Box>
        </Reveal>

        {/* VALUES */}
        <Box id="values" component="section" aria-label="Why shop with us" sx={{ pt: { xs: 8, md: 12 } }}>
          <Box sx={{ display: 'grid', gap: { xs: 2, md: 3 }, gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' } }}>
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 80}>
                <Box sx={{ border: `1px solid ${palette.ink}`, borderRadius: '32px', px: { xs: 2, md: 3 }, py: { xs: 2.5, md: 3.5 }, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', textAlign: 'center' }}>
                  <Typography variant="h6" sx={{ fontSize: { xs: '1rem', md: '1.2rem' }, lineHeight: 1.3, mb: 0.75 }}>{v.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{v.text}</Typography>
                </Box>
              </Reveal>
            ))}
          </Box>
        </Box>
      </Container>
      </Box>
    </>
  )
}
