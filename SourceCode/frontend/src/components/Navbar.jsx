import { useState } from 'react'
import { Link as RouterLink, NavLink, useNavigate } from 'react-router-dom'
import {
  AppBar, Toolbar, Typography, Button, IconButton, Badge, Box, Menu, MenuItem, Drawer, List,
  ListItemButton, ListItemText, Divider, Tooltip, Avatar, ListItemIcon,
} from '@mui/material'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import MenuIcon from '@mui/icons-material/Menu'
import SpaIcon from '@mui/icons-material/Spa'
import LogoutIcon from '@mui/icons-material/Logout'
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined'
import MailOutlinedIcon from '@mui/icons-material/MailOutlined'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { user, isAdmin, signOut } = useAuth()
  const { count } = useCart()
  const navigate = useNavigate()
  const [anchor, setAnchor] = useState(null)
  const [drawerOpen, setDrawerOpen] = useState(false)

  const links = [
    { to: '/', label: 'Ana Sayfa', end: true },
    { to: '/products', label: 'Ürünler' },
    { to: '/contact', label: 'İletişim' },
    ...(isAdmin ? [{ to: '/admin', label: 'Admin Paneli' }] : []),
  ]

  const handleLogout = () => {
    setAnchor(null)
    setDrawerOpen(false)
    signOut()
    navigate('/')
  }

  const initial = (user?.displayName || user?.email || '?').charAt(0).toUpperCase()

  return (
    <AppBar position="sticky" color="inherit" sx={{ bgcolor: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(8px)' }}>
      <Toolbar sx={{ gap: 1 }}>
        <IconButton sx={{ display: { md: 'none' } }} onClick={() => setDrawerOpen(true)} aria-label="Menüyü aç" color="primary">
          <MenuIcon />
        </IconButton>
        <Box component={RouterLink} to="/" sx={{ display: 'flex', alignItems: 'center', gap: 1, textDecoration: 'none', flexGrow: 1 }}>
          <SpaIcon color="primary" />
          <Typography variant="h6" sx={{ color: 'primary.main', fontWeight: 700 }}>Rosé Beauty</Typography>
        </Box>

        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 0.5 }}>
          {links.map((l) => (
            <Button
              key={l.to}
              component={NavLink}
              to={l.to}
              end={l.end}
              sx={{ color: 'text.primary', '&.active': { color: 'primary.main', bgcolor: 'secondary.light' } }}
            >
              {l.label}
            </Button>
          ))}
        </Box>

        <Tooltip title="Sepetim">
          <IconButton component={RouterLink} to="/cart" color="primary" aria-label={`Sepet, ${count} ürün`}>
            <Badge badgeContent={count} color="primary">
              <ShoppingBagOutlinedIcon />
            </Badge>
          </IconButton>
        </Tooltip>

        {user ? (
          <>
            <Tooltip title="Hesabım">
              <IconButton onClick={(e) => setAnchor(e.currentTarget)} aria-label="Hesap menüsü">
                <Avatar sx={{ width: 34, height: 34, bgcolor: 'primary.main', fontSize: 16 }}>{initial}</Avatar>
              </IconButton>
            </Tooltip>
            <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => setAnchor(null)}>
              <Box sx={{ px: 2, py: 1 }}>
                <Typography sx={{ fontWeight: 600 }}>{user.displayName || 'Hesabım'}</Typography>
                <Typography variant="body2" color="text.secondary">{user.email}</Typography>
              </Box>
              <Divider />
              <MenuItem component={RouterLink} to="/orders" onClick={() => setAnchor(null)}>
                <ListItemIcon><ReceiptLongOutlinedIcon fontSize="small" /></ListItemIcon>Siparişlerim
              </MenuItem>
              <MenuItem component={RouterLink} to="/contact" onClick={() => setAnchor(null)}>
                <ListItemIcon><MailOutlinedIcon fontSize="small" /></ListItemIcon>Mesajlarım
              </MenuItem>
              <MenuItem onClick={handleLogout}>
                <ListItemIcon><LogoutIcon fontSize="small" /></ListItemIcon>Çıkış Yap
              </MenuItem>
            </Menu>
          </>
        ) : (
          <Button variant="contained" component={RouterLink} to="/login" sx={{ ml: 1 }}>Giriş Yap</Button>
        )}
      </Toolbar>

      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)}>
        <Box sx={{ width: 250 }} role="navigation">
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, p: 2 }}>
            <SpaIcon color="primary" />
            <Typography variant="h6" color="primary">Rosé Beauty</Typography>
          </Box>
          <Divider />
          <List>
            {links.map((l) => (
              <ListItemButton key={l.to} component={NavLink} to={l.to} end={l.end} onClick={() => setDrawerOpen(false)}
                sx={{ '&.active': { color: 'primary.main', bgcolor: 'secondary.light' } }}>
                <ListItemText primary={l.label} />
              </ListItemButton>
            ))}
            {user && (
              <ListItemButton component={NavLink} to="/orders" onClick={() => setDrawerOpen(false)}>
                <ListItemText primary="Siparişlerim" />
              </ListItemButton>
            )}
          </List>
          {user && (
            <>
              <Divider />
              <List>
                <ListItemButton onClick={handleLogout}><ListItemText primary="Çıkış Yap" /></ListItemButton>
              </List>
            </>
          )}
        </Box>
      </Drawer>
    </AppBar>
  )
}
