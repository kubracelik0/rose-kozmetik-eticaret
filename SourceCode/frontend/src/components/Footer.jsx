import { useState } from 'react'
import { Link as RouterLink, useLocation } from 'react-router-dom'
import { Box, Container, Typography, Link, Stack, TextField, Button, IconButton } from '@mui/material'
import InstagramIcon from '@mui/icons-material/Instagram'
import PinterestIcon from '@mui/icons-material/Pinterest'
import YouTubeIcon from '@mui/icons-material/YouTube'
import { Logo } from './Navbar'
import { useNotify } from '../context/SnackbarContext'
import { palette } from '../theme/theme'
import { Checker, GirlBand, LoveStrip } from './Decor'

const YEAR = new Date().getFullYear()
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const COLUMNS = [
  { title: 'Shop', links: [['All products', '/products'], ['Makeup', '/products?category=1'], ['Skincare', '/products?category=2'], ['Fragrance', '/products?category=3'], ['Haircare', '/products?category=4']] },
  { title: 'Help', links: [['Contact us', '/contact'], ['My orders', '/orders'], ['Wishlist', '/wishlist'], ['Skin quiz', '/skin-quiz'], ['Sign in', '/login']] },
  { title: 'About', links: [['Our story', '/#values'], ['Ingredients', '/#values'], ['Reviews', '/#reviews']] },
]

export function NewsletterForm({ dark = false }) {
  const notify = useNotify()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const submit = (e) => {
    e.preventDefault()
    if (!EMAIL_RE.test(email.trim())) {
      setError('Please enter a valid email')
      return
    }
    setError('')
    setEmail('')
    notify('You’re on the list! 💌 Check your inbox for 10% off.')
  }
  return (
    <Stack component="form" onSubmit={submit} direction={{ xs: 'column', sm: 'row' }} spacing={1} noValidate>
      <TextField
        size="small" placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)}
        error={!!error} helperText={error || ' '} fullWidth
        slotProps={{ htmlInput: { 'aria-label': 'Email for newsletter' } }}
        sx={{ '& .MuiOutlinedInput-root': { borderRadius: 999, bgcolor: dark ? 'background.paper' : undefined } }}
      />
      <Button type="submit" variant="contained" sx={{ flexShrink: 0, height: 40 }}>Sign up</Button>
    </Stack>
  )
}

export default function Footer() {
  const { pathname } = useLocation()
  const isHome = pathname === '/'
  // Ana sayfa ve admin panelinde footer üst boşluksuz başlar (admin yan menüsü damaya kadar uzanır)
  const flush = isHome || pathname === '/skin-quiz' || pathname.startsWith('/admin')
  return (
    <Box component="footer" sx={{ bgcolor: palette.blush, pb: 4, mt: flush ? 0 : { xs: 6, md: 10 } }}>
      {/* 'Made With Love' şeridi sadece ana sayfada */}
      {isHome && <Box sx={{ bgcolor: 'background.default', pb: { xs: 3, md: 5 } }}><LoveStrip /></Box>}
      <Checker />
      <GirlBand />
      <Container maxWidth="lg">
        <Box sx={{ display: 'grid', gap: 5, gridTemplateColumns: { xs: '1fr 1fr', md: '1.6fr 1fr 1fr 1fr' } }}>
          <Box sx={{ gridColumn: { xs: '1 / -1', md: 'auto' } }}>
            <Logo size={28} />
            <Typography color="text.secondary" sx={{ mt: 1.5, mb: 2, maxWidth: 340 }}>
              Skin first, makeup second. Get product drops, tips and 10% off your first order.
            </Typography>
            <NewsletterForm />
          </Box>
          {COLUMNS.map((col) => (
            <Box key={col.title}>
              <Typography variant="overline" color="text.secondary">{col.title}</Typography>
              <Stack spacing={1} sx={{ mt: 1 }}>
                {col.links.map(([label, to]) => (
                  <Link key={label} component={RouterLink} to={to} underline="hover" color="text.primary" sx={{ fontSize: 15 }}>{label}</Link>
                ))}
              </Stack>
            </Box>
          ))}
        </Box>
        <Box sx={{ mt: 7, pt: 3, borderTop: 1, borderColor: 'divider', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2 }}>
          <Typography variant="body2" color="text.secondary">© {YEAR} Rosé Beauty. Made with love for a school project.</Typography>
          <Stack direction="row" spacing={0.5}>
            <IconButton aria-label="Instagram" size="small"><InstagramIcon fontSize="small" /></IconButton>
            <IconButton aria-label="Pinterest" size="small"><PinterestIcon fontSize="small" /></IconButton>
            <IconButton aria-label="YouTube" size="small"><YouTubeIcon fontSize="small" /></IconButton>
          </Stack>
        </Box>
      </Container>
    </Box>
  )
}
