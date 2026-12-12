import { Link as RouterLink } from 'react-router-dom'
import { AppBar, Toolbar, Typography, Button, IconButton, Badge, Box } from '@mui/material'
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined'
import PersonOutlinedIcon from '@mui/icons-material/PersonOutlined'
import SpaIcon from '@mui/icons-material/Spa'

export default function Navbar() {
  return (
    <AppBar position="sticky" color="inherit" sx={{ bgcolor: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(8px)' }}>
      <Toolbar sx={{ gap: 1 }}>
        <SpaIcon color="primary" />
        <Typography
          variant="h6"
          component={RouterLink}
          to="/"
          sx={{ color: 'primary.main', textDecoration: 'none', fontWeight: 700, flexGrow: 1 }}
        >
          Rosé Beauty
        </Typography>
        <Box sx={{ display: { xs: 'none', sm: 'flex' }, gap: 1 }}>
          <Button component={RouterLink} to="/">Ana Sayfa</Button>
          <Button component={RouterLink} to="/products">Ürünler</Button>
          <Button component={RouterLink} to="/orders">Siparişlerim</Button>
          <Button component={RouterLink} to="/admin">Admin</Button>
        </Box>
        <IconButton component={RouterLink} to="/login" color="primary" aria-label="Giriş yap">
          <PersonOutlinedIcon />
        </IconButton>
        <IconButton component={RouterLink} to="/cart" color="primary" aria-label="Sepet">
          <Badge badgeContent={0} color="secondary" showZero={false}>
            <ShoppingBagOutlinedIcon />
          </Badge>
        </IconButton>
      </Toolbar>
    </AppBar>
  )
}
