import { Link as RouterLink } from 'react-router-dom'
import { Box, Container, Typography, Button, Stack, Alert, Skeleton } from '@mui/material'
import useApi from '../utils/useApi'
import ProductRow from '../components/ProductRow'
import ProductGrid from '../components/ProductGrid'
import ProductImage from '../components/ProductImage'
import Reveal from '../components/Reveal'
import { NewsletterForm } from '../components/Footer'
import { SITE_IMAGES } from '../utils/images'
import { palette } from '../theme/theme'
import { Sparkle, Moon, Checker } from '../components/Decor'

const PASTELS = [palette.butter, palette.lilac, palette.baby, palette.mint]

// Hero seçimi: 'type' = fotoğrafsız, sadece yazı ve süsler | 'photo' = /images/hero.jpg arka planlı
// (eski görsel /images/hero-old.jpg olarak duruyor)
const HERO_VARIANT = 'type'

function HeroButtons({ secondary }) {
  return (
    <Stack direction="row" spacing={1.5} sx={{ flexWrap: 'wrap', rowGap: 1.5, justifyContent: 'inherit' }}>
      <Button variant="contained" size="large" component={RouterLink} to="/products"
        sx={{ bgcolor: 'var(--fuchsia)', fontSize: '1.05rem', px: 4.5, boxShadow: '0 5px 0 #B8125F', '&:hover': { bgcolor: '#C8156C', transform: 'translateY(-2px)' } }}>
        Find your glow ✦
      </Button>
      {secondary}
    </Stack>
  )
}

function TypeHero() {
  const blob = (bg, s) => ({ position: 'absolute', borderRadius: '50%', bgcolor: bg, filter: 'blur(2px)', opacity: 0.9, ...s })
  return (
    <Box component="section" aria-label="Welcome" sx={{ position: 'relative', overflow: 'hidden',
      background: `radial-gradient(ellipse at 50% 45%, #FFFFFF 0%, ${palette.blush} 45%, ${palette.pink} 100%)`,
      minHeight: { xs: 560, md: 580, lg: 620 }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {/* pastel blobs */}
      <Box aria-hidden sx={blob(palette.butter, { width: { xs: 120, md: 220 }, height: { xs: 120, md: 220 }, top: { xs: -40, md: -60 }, left: { xs: -40, md: '4%' } })} />
      <Box aria-hidden sx={blob(palette.lilac, { width: { xs: 140, md: 260 }, height: { xs: 140, md: 260 }, bottom: { xs: -60, md: -90 }, right: { xs: -50, md: '6%' } })} />
      <Box aria-hidden sx={blob(palette.baby, { width: { xs: 70, md: 120 }, height: { xs: 70, md: 120 }, bottom: { xs: 40, md: 70 }, left: { xs: -20, md: '12%' } })} />
      <Box aria-hidden sx={blob(palette.mint, { width: { xs: 60, md: 100 }, height: { xs: 60, md: 100 }, top: { xs: 30, md: 60 }, right: { xs: -10, md: '14%' } })} />
      {/* sparkles & moons */}
      <Sparkle size={36} sx={{ position: 'absolute', top: { xs: 34, md: 70 }, left: { xs: '18%', md: '18%' } }} />
      <Moon size={28} delay={0.8} sx={{ position: 'absolute', top: { xs: 60, md: 110 }, right: { xs: '16%', md: '24%' } }} />
      <Sparkle size={18} delay={1.4} sx={{ position: 'absolute', top: { xs: 110, md: 200 }, left: { xs: '6%', md: '9%' } }} />
      <Sparkle size={24} delay={2} sx={{ position: 'absolute', bottom: { xs: 70, md: 110 }, right: { xs: '8%', md: '17%' } }} />
      <Moon size={20} delay={1.1} sx={{ position: 'absolute', bottom: { xs: 30, md: 60 }, left: { xs: '30%', md: '26%' } }} />
      <Sparkle size={14} delay={2.6} sx={{ position: 'absolute', top: { md: 260 }, right: { md: '8%' }, display: { xs: 'none', md: 'block' } }} />
      <Sparkle size={16} delay={0.3} sx={{ position: 'absolute', bottom: { md: 200 }, left: { md: '5%' }, display: { xs: 'none', md: 'block' } }} />

      <Box className="fade-up" sx={{ position: 'relative', textAlign: 'center', px: 3, py: { xs: 7, md: 9 }, maxWidth: 980, justifyContent: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Typography sx={{ display: 'inline-block', bgcolor: '#fff', borderRadius: 999, px: 2, py: 0.5, fontWeight: 600, fontSize: 12, letterSpacing: '.08em', textTransform: 'uppercase', boxShadow: '0 2px 0 rgba(224,25,122,.15)' }}>
          New season ✦ Skin first
        </Typography>
        <Typography variant="h1" sx={{ fontSize: { xs: '2.7rem', sm: '4.2rem', md: '5.4rem', lg: '6.2rem' }, mt: 3, color: 'var(--fuchsia)', textShadow: '0 4px 0 #fff' }}>
          Every girl has a<Box component="br" sx={{ display: { xs: 'none', sm: 'inline' } }} /> glow-up power!
        </Typography>
        <Typography sx={{ fontFamily: 'var(--font-script)', fontSize: { xs: '1.5rem', md: '2.1rem' }, color: palette.ink, mt: 1.5, mb: 2.5 }}>
          — or maybe more
        </Typography>
        <Typography sx={{ fontSize: { xs: '1.02rem', md: '1.15rem' }, maxWidth: 460, mb: 4.5 }}>
          Gentle skincare and easy, glowy makeup made for real life. Less effort, more you.
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <HeroButtons secondary={<Button variant="outlined" size="large" component={RouterLink} to="/products" sx={{ bgcolor: 'rgba(255,255,255,.75)' }}>Shop bestsellers</Button>} />
        </Box>
      </Box>
    </Box>
  )
}

function PhotoHero() {
  return (
    <Box component="section" aria-label="Welcome" sx={{ position: 'relative', overflow: 'hidden', bgcolor: palette.pink,
      backgroundImage: { xs: `linear-gradient(180deg, rgba(246,220,216,0) 0px, rgba(246,220,216,0) 170px, rgba(246,220,216,1) 300px), url(${SITE_IMAGES.hero})`, md: `linear-gradient(90deg, rgba(251,237,234,.92) 0%, rgba(251,237,234,.88) 36%, rgba(251,237,234,0) 62%), url(${SITE_IMAGES.hero})` },
      backgroundSize: { xs: 'auto 380px', sm: 'auto 460px', md: 'cover' }, backgroundPosition: { xs: '78% top', md: 'center right' }, backgroundRepeat: 'no-repeat',
      minHeight: { md: 600, lg: 660 }, display: 'flex', alignItems: 'center', pt: { xs: '250px', sm: '320px', md: 0 } }}>
      <Sparkle size={34} sx={{ position: 'absolute', top: { xs: 24, md: 56 }, left: { xs: 24, md: '6%' } }} />
      <Moon size={26} delay={0.8} sx={{ position: 'absolute', top: { xs: 70, md: 90 }, left: { xs: '30%', md: '40%' } }} />
      <Sparkle size={18} delay={1.4} sx={{ position: 'absolute', top: { xs: 140, md: 120 }, left: { xs: '12%', md: '36%' } }} />
      <Sparkle size={26} delay={2} sx={{ position: 'absolute', bottom: { xs: 30, md: 60 }, right: { xs: 24, md: '5%' } }} />
      <Moon size={20} delay={1.1} sx={{ position: 'absolute', bottom: 90, left: '44%', display: { xs: 'none', md: 'block' } }} />
      <Sparkle size={14} delay={2.6} sx={{ position: 'absolute', bottom: 150, left: '4%', display: { xs: 'none', md: 'block' } }} />

      <Box className="fade-up" sx={{ position: 'relative', width: '100%', maxWidth: 1400, mx: 'auto', px: { xs: 3, md: 8 }, py: { xs: 5, md: 8 } }}>
        <Box sx={{ maxWidth: { md: 560, lg: 620 } }}>
          <Typography sx={{ display: 'inline-block', bgcolor: '#fff', borderRadius: 999, px: 2, py: 0.5, fontWeight: 600, fontSize: 12, letterSpacing: '.08em', textTransform: 'uppercase' }}>
            New season ✦ Skin first
          </Typography>
          <Typography variant="h1" sx={{ fontSize: { xs: '2.8rem', sm: '3.8rem', md: '4.6rem', lg: '5.2rem' }, mt: 2.5, color: 'var(--fuchsia)', textShadow: '0 3px 0 #fff' }}>
            Every girl has a glow-up power!
          </Typography>
          <Typography sx={{ fontFamily: 'var(--font-script)', fontSize: { xs: '1.5rem', md: '2rem' }, color: palette.ink, mt: 1, mb: 2.5 }}>
            — or maybe more
          </Typography>
          <Typography sx={{ fontSize: { xs: '1.02rem', md: '1.15rem' }, maxWidth: 440, mb: 4 }}>
            Gentle skincare and easy, glowy makeup made for real life. Less effort, more you.
          </Typography>
          <Stack direction="row" spacing={1.5} sx={{ flexWrap: 'wrap', rowGap: 1.5 }}>
            <Button variant="contained" size="large" component={RouterLink} to="/products"
              sx={{ bgcolor: 'var(--fuchsia)', fontSize: '1.05rem', px: 4.5, boxShadow: '0 5px 0 #B8125F', '&:hover': { bgcolor: '#C8156C', transform: 'translateY(-2px)' } }}>
              Find your glow ✦
            </Button>
            <Button variant="outlined" size="large" component={RouterLink} to="/products?category=2" sx={{ bgcolor: 'rgba(255,255,255,.7)' }}>Explore skincare</Button>
          </Stack>
        </Box>
      </Box>
    </Box>
  )
}

const VALUES = [
  { emoji: '🐰', title: 'Cruelty-free', text: 'Never tested on animals. Ever.' },
  { emoji: '🌿', title: 'Clean formulas', text: 'No parabens, no sulfates, no fuss.' },
  { emoji: '🧪', title: 'Dermatologist tested', text: 'Gentle enough for sensitive skin.' },
  { emoji: '📦', title: 'Free shipping', text: 'On every single order, always.' },
]

const REVIEWS = [
  { name: 'Elif K.', product: 'Hyaluronic Cloud Cream', text: 'My skin has never felt this bouncy. I wake up looking like I actually slept 8 hours.' },
  { name: 'Maya S.', product: 'Velvet Matte Liquid Lipstick', text: 'Finally a matte lipstick that doesn’t feel like sandpaper. The colour lasts through coffee.' },
  { name: 'Zeynep A.', product: 'Rose Water Toning Mist', text: 'I keep one in my bag and one on my desk. It smells like a garden after rain.' },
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
  const categories = useApi('/categories')
  const products = useApi('/products')
  const list = products.data || []
  const bestsellers = list.filter((p) => p.bestseller && p.stock > 0)
  const fresh = list.slice(0, 8)

  return (
    <>
      {/* HERO */}
      {HERO_VARIANT === 'photo' ? <PhotoHero /> : <TypeHero />}
      <Checker />

      {/* Soft pastel background that drifts butter → lilac → baby blue → mint → blush */}
      <Box sx={{ background: 'linear-gradient(180deg, #FFFBEA 0%, #F8F3FE 28%, #F1F7FE 52%, #F0FBF5 76%, #FFF8F6 100%)', pb: { xs: 6, md: 10 } }}>
      <Container maxWidth="lg">
        {/* CATEGORIES */}
        <Box component="section" aria-labelledby="shop-by-category" sx={{ pt: { xs: 7, md: 11 } }}>
          <Reveal>
            <Typography sx={{ fontFamily: 'var(--font-script)', color: 'text.secondary', fontSize: { xs: '1rem', md: '1.15rem' } }}>Shop by category</Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.25, mb: 4 }}>
              <Typography id="shop-by-category" variant="h3" component="h2" sx={{ fontSize: { xs: '1.9rem', md: '2.6rem' }, color: 'var(--fuchsia)' }}>Find your thing</Typography>
              <Moon size={22} delay={0.6} />
            </Box>
          </Reveal>
          {categories.error ? <Alert severity="error">{categories.error}</Alert> : (
            <Box sx={{ display: 'grid', gap: { xs: 1.5, md: 2.5 }, gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' } }}>
              {(categories.data || [null, null, null, null]).map((c, i) =>
                c ? (
                  <Reveal key={c.id} delay={i * 80}>
                    <Box component={RouterLink} to={`/products?category=${c.id}`} sx={{ display: 'block', position: 'relative', color: 'inherit', textDecoration: 'none', '&:hover img': { transform: 'scale(1.05)' } }}>
                      <ProductImage src={SITE_IMAGES.category(c.name)} alt={c.name} label={null} ratio="4 / 5" bg={PASTELS[i % 4]} rounded={22} />
                      <Box sx={{ position: 'absolute', left: 14, bottom: 14, bgcolor: '#fff', borderRadius: 999, px: 2, py: 0.75, fontWeight: 700, fontSize: 15, color: 'var(--fuchsia)', boxShadow: '0 3px 0 rgba(224,25,122,.25)' }}>
                        {c.name} →
                      </Box>
                    </Box>
                  </Reveal>
                ) : <Skeleton key={i} variant="rounded" sx={{ aspectRatio: '4 / 5', height: 'auto', borderRadius: 3.5 }} />,
              )}
            </Box>
          )}
        </Box>

        {/* BESTSELLERS */}
        <Box component="section" sx={{ pt: { xs: 8, md: 12 } }}>
          <Reveal><SectionTitle eyebrow="Fan favourites" title="Bestsellers" action={<Button component={RouterLink} to="/products" color="inherit" sx={{ textDecoration: 'underline', display: { xs: 'none', md: 'inline-flex' }, mr: 14 }}>Shop all</Button>} /></Reveal>
          {products.loading ? <Skeleton variant="rounded" height={360} /> : products.error ? <Alert severity="error">{products.error}</Alert> : (
            <ProductRow products={bestsellers.length ? bestsellers : list.slice(0, 6)} label="Bestsellers" />
          )}
        </Box>
      </Container>

      {/* PROMO BANNER */}
      <Reveal>
        <Box component="section" sx={{ mt: { xs: 8, md: 12 }, bgcolor: palette.blush }}>
          <Box sx={{ maxWidth: 1400, mx: 'auto', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, alignItems: 'center' }}>
            <ProductImage src={SITE_IMAGES.promo} alt="Pink Blossom Eau de Parfum" label="Your promo photo goes here" ratio="4 / 3" rounded={0} bg={palette.pink} />
            <Box sx={{ px: { xs: 3, md: 9 }, py: { xs: 6, md: 6 } }}>
              <Typography variant="overline">Just dropped</Typography>
              <Typography variant="h2" sx={{ fontSize: { xs: '2.3rem', md: '3.4rem' }, my: 1.5, color: 'var(--fuchsia)' }}>Pink Blossom.<br />Our first scent.</Typography>
              <Typography sx={{ maxWidth: 420, mb: 4 }}>Peony, pink pepper and a soft vanilla musk. Smells like your favourite sweater — if your sweater was a bouquet.</Typography>
              <Button variant="contained" size="large" component={RouterLink} to="/products?category=3">Discover the scent</Button>
            </Box>
          </Box>
        </Box>
      </Reveal>

      <Container maxWidth="lg">
        {/* NEW IN */}
        <Box component="section" sx={{ pt: { xs: 8, md: 12 } }}>
          <Reveal><SectionTitle eyebrow="The full lineup" title="New in" action={<Button component={RouterLink} to="/products" color="inherit" sx={{ textDecoration: 'underline' }}>View all</Button>} /></Reveal>
          {products.data && <ProductGrid products={fresh} />}
        </Box>

        {/* VALUES */}
        <Box id="values" component="section" sx={{ pt: { xs: 8, md: 12 } }}>
          <Box sx={{ display: 'grid', gap: { xs: 2, md: 3 }, gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' } }}>
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 80}>
                <Box sx={{ bgcolor: PASTELS[i % 4], borderRadius: 5, p: { xs: 2.5, md: 3.5 }, height: '100%' }}>
                  <Typography sx={{ fontSize: 30 }} aria-hidden>{v.emoji}</Typography>
                  <Typography variant="h6" sx={{ mt: 1 }}>{v.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{v.text}</Typography>
                </Box>
              </Reveal>
            ))}
          </Box>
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
      </Container>
      </Box>
    </>
  )
}
