import { useEffect, useState } from 'react'
import { Link as RouterLink, NavLink, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import {
  AppBar, Toolbar, Typography, Button, IconButton, Badge, Box, Menu, MenuItem, Drawer, List,
  ListItemButton, ListItemText, Divider, Tooltip, ListItemIcon, Chip,
} from '@mui/material'
import MenuIcon from '@mui/icons-material/Menu'
import CloseIcon from '@mui/icons-material/Close'
import SearchIcon from '@mui/icons-material/Search'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import PersonOutlineIcon from '@mui/icons-material/PersonOutlined'
import LogoutIcon from '@mui/icons-material/Logout'
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined'
import MailOutlinedIcon from '@mui/icons-material/MailOutlined'
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useNotify } from '../context/SnackbarContext'
import { SKIN_TYPES } from '../utils/skinTypes'
import { palette } from '../theme/theme'
import AnnouncementBar from './AnnouncementBar'
import { Checker } from './Decor'

const LINKS = [
  { to: '/products', label: 'Shop all', end: true },
  { to: '/products?category=1', label: 'Makeup' },
  { to: '/products?category=2', label: 'Skincare' },
  { to: '/products?category=3', label: 'Fragrance' },
  { to: '/products?category=4', label: 'Haircare' },
  { to: '/skin-quiz', label: 'Skin Quiz' },
]

// GEÇİCİ: "Rosé" yazı tipi denemesi, adres çubuğunda ?logo=<aşağıdaki adlardan biri>. Biri seçilince diğerleri silinecek.
const gfont = (family) => `https://fonts.googleapis.com/css2?family=${family}&display=swap`
const LOGO_FONTS = {
  fraunces: { scale: 1.22, star: { top: '-0.5em', right: '-0.72em' }, sx: { fontFamily: 'var(--font-heading)', letterSpacing: '-0.03em' } },
  playfair: { scale: 1.26, star: { top: '-0.5em', right: '-0.72em' }, sx: { fontFamily: 'var(--font-editorial)', letterSpacing: '-0.02em' } },
  'playfair-italic': { scale: 1.28, star: { top: '-0.5em', right: '-0.98em' }, sx: { fontFamily: 'var(--font-editorial)', fontStyle: 'italic', letterSpacing: '-0.01em' } },
  cormorant: { href: gfont('Cormorant+Garamond:ital,wght@1,700'), scale: 1.5, star: { top: '-0.3em', right: '-1em' }, sx: { fontFamily: '"Cormorant Garamond", Georgia, serif', fontStyle: 'italic', letterSpacing: '-0.01em' } },
  dmserif: { href: gfont('DM+Serif+Display:ital@1'), scale: 1.34, star: { top: '-0.55em', right: '-1em' }, sx: { fontFamily: '"DM Serif Display", Georgia, serif', fontStyle: 'italic', fontWeight: 400 } },
  gloock: { href: gfont('Gloock'), scale: 1.24, star: { top: '-0.5em', right: '-0.75em' }, sx: { fontFamily: 'Gloock, Georgia, serif', fontWeight: 400, letterSpacing: '-0.01em' } },
}

export function Logo({ size = 22 }) {
  const [params] = useSearchParams()
  const font = LOGO_FONTS[params.get('logo')] || LOGO_FONTS.fraunces
  return (
    <Typography component="span" sx={{ display: 'inline-flex', alignItems: 'baseline', gap: '0.18em', lineHeight: 1, whiteSpace: 'nowrap' }}>
      {font.href && <link rel="stylesheet" href={font.href} />}
      <Box component="span" sx={{ fontWeight: 700, ...font.sx, color: 'var(--fuchsia)', fontSize: size * font.scale, position: 'relative', textShadow: '0 2px 0 var(--c-sticker)' }}>
        Rosé
        <Box component="span" aria-hidden sx={{ position: 'absolute', ...font.star, fontSize: '0.42em', fontFamily: 'var(--font-display)', fontStyle: 'normal', fontWeight: 400, letterSpacing: 0, color: 'var(--fuchsia)' }}>✦</Box>
      </Box>
      <Box component="span" sx={{ fontFamily: 'var(--font-script)', color: 'text.primary', fontSize: size * 0.82, ml: '0.25em' }}>beauty</Box>
    </Typography>
  )
}

export default function Navbar() {
  const { user, isAdmin, signOut, initializing } = useAuth()
  const { count, openDrawer } = useCart()
  const wishlist = useWishlist()
  const notify = useNotify()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const [anchor, setAnchor] = useState(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => {
    setAnchor(null)
    setMobileOpen(false)
  }
  const handleLogout = async () => {
    close()
    await signOut()
    notify('You’re signed out. See you soon!', 'info')
    navigate('/')
  }

  return (
    <>
      <AnnouncementBar />
      <AppBar position="sticky" color="inherit" elevation={0}
        sx={{ bgcolor: palette.nav, backdropFilter: 'saturate(180%) blur(14px)',
          boxShadow: scrolled ? '0 6px 18px rgba(224,25,122,.10)' : 'none', transition: 'box-shadow .2s',
          '& .MuiIconButton-root': { color: 'var(--fuchsia)', '&:hover': { bgcolor: 'background.paper' } } }}>
        <Toolbar sx={{ gap: { xs: 0.5, sm: 1 }, minHeight: { xs: 60, md: 68 }, maxWidth: 1400, width: '100%', mx: 'auto' }}>
          <IconButton sx={{ display: { md: 'none' }, ml: -1 }} onClick={() => setMobileOpen(true)} aria-label="Open menu">
            <MenuIcon />
          </IconButton>
          <Box component={RouterLink} to="/" aria-label="Rosé Beauty home" sx={{ textDecoration: 'none', color: 'inherit', mr: { md: 1, lg: 4 } }}>
            <Logo />
          </Box>

          <Box component="nav" aria-label="Main" sx={{ display: { xs: 'none', md: 'flex' }, gap: { md: 0, lg: 0.5 }, flexGrow: 1 }}>
            {LINKS.map((l) => (
              <Button key={l.label} component={RouterLink} to={l.to} color="inherit" sx={{ px: { md: 0.9, lg: 1.75 }, whiteSpace: 'nowrap', fontWeight: 600, '&:hover': { bgcolor: 'background.paper', color: 'var(--fuchsia)' } }}>
                {l.label}
              </Button>
            ))}
          </Box>
          <Box sx={{ flexGrow: { xs: 1, md: 0 } }} />

          <Tooltip title="Search">
            <IconButton component={RouterLink} to="/products?focus=search" aria-label="Search products"><SearchIcon /></IconButton>
          </Tooltip>
          <Tooltip title="Wishlist">
            <IconButton component={RouterLink} to="/wishlist" aria-label={`Wishlist, ${wishlist.count} items`} sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>
              <Badge badgeContent={wishlist.count} sx={{ '& .MuiBadge-badge': { bgcolor: 'var(--fuchsia-fill)', color: '#fff', fontWeight: 700 } }}><FavoriteBorderIcon /></Badge>
            </IconButton>
          </Tooltip>
          {user ? (
            <Tooltip title="Account">
              <IconButton onClick={(e) => setAnchor(e.currentTarget)} aria-label="Account menu" aria-haspopup="menu"><PersonOutlineIcon /></IconButton>
            </Tooltip>
          ) : initializing ? null : (
            <Tooltip title="Sign in">
              <IconButton component={RouterLink} to="/login" aria-label="Sign in"><PersonOutlineIcon /></IconButton>
            </Tooltip>
          )}
          <Tooltip title="Bag">
            <IconButton onClick={openDrawer} aria-label={`Shopping bag, ${count} items`}>
              <Badge badgeContent={count} sx={{ '& .MuiBadge-badge': { bgcolor: 'var(--fuchsia-fill)', color: '#fff', fontWeight: 700 } }}><ShoppingBagOutlinedIcon /></Badge>
            </IconButton>
          </Tooltip>
        </Toolbar>
      </AppBar>
      {/* Mağaza ve kategori sayfalarında dama şerit yok */}
      {pathname.replace(/\/$/, '') !== '/products' && <Checker />}

      <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} transformOrigin={{ vertical: 'top', horizontal: 'right' }}>
        <Box sx={{ px: 2, py: 1.25 }}>
          <Typography sx={{ fontWeight: 600 }}>Hi, {user?.displayName?.split(' ')[0] || 'there'} 👋</Typography>
          <Typography variant="body2" color="text.secondary">{user?.email}</Typography>
          {user?.skinType && (
            <Chip size="small" component={RouterLink} to={`/skin-quiz?result=${user.skinType}`} clickable onClick={close}
              label={`Your skin type: ${SKIN_TYPES[user.skinType].label} ${SKIN_TYPES[user.skinType].emoji}`} sx={{ mt: 1, bgcolor: palette.pink }} />
          )}
        </Box>
        <Divider />
        {isAdmin && (
          <MenuItem component={RouterLink} to="/admin" onClick={close}><ListItemIcon><DashboardOutlinedIcon fontSize="small" /></ListItemIcon>Admin dashboard</MenuItem>
        )}
        <MenuItem component={RouterLink} to="/orders" onClick={close}><ListItemIcon><ReceiptLongOutlinedIcon fontSize="small" /></ListItemIcon>My orders</MenuItem>
        <MenuItem component={RouterLink} to="/contact" onClick={close}><ListItemIcon><MailOutlinedIcon fontSize="small" /></ListItemIcon>Messages</MenuItem>
        <MenuItem component={RouterLink} to="/wishlist" onClick={close}><ListItemIcon><FavoriteBorderIcon fontSize="small" /></ListItemIcon>Wishlist</MenuItem>
        <Divider />
        <MenuItem onClick={handleLogout}><ListItemIcon><LogoutIcon fontSize="small" /></ListItemIcon>Sign out</MenuItem>
      </Menu>

      <Drawer open={mobileOpen} onClose={() => setMobileOpen(false)} slotProps={{ paper: { sx: { width: '86%', maxWidth: 360 } } }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', p: 2 }}>
          <Logo />
          <IconButton onClick={() => setMobileOpen(false)} aria-label="Close menu"><CloseIcon /></IconButton>
        </Box>
        <List component="nav" aria-label="Mobile">
          {LINKS.map((l) => (
            <ListItemButton key={l.label} component={RouterLink} to={l.to} onClick={close} sx={{ py: 1.5 }}>
              <ListItemText primary={l.label} slotProps={{ primary: { sx: { fontSize: 24, fontFamily: 'var(--font-display)', color: 'var(--fuchsia)' } } }} />
            </ListItemButton>
          ))}
        </List>
        <Divider />
        <List>
          {[
            { to: '/wishlist', label: 'Wishlist' },
            { to: '/contact', label: 'Contact us' },
            ...(user ? [{ to: '/orders', label: 'My orders' }] : [{ to: '/login', label: 'Sign in' }, { to: '/register', label: 'Create account' }]),
            ...(isAdmin ? [{ to: '/admin', label: 'Admin dashboard' }] : []),
          ].map((l) => (
            <ListItemButton key={l.to} component={NavLink} to={l.to} onClick={close}><ListItemText primary={l.label} /></ListItemButton>
          ))}
          {user && <ListItemButton onClick={handleLogout}><ListItemText primary="Sign out" /></ListItemButton>}
        </List>
      </Drawer>
    </>
  )
}
