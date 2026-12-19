import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { Box } from '@mui/material'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import CartDrawer from './components/CartDrawer'
import RequireAuth from './components/RequireAuth'
import Home from './pages/Home'
import Products from './pages/Products'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Login from './pages/Login'
import Register from './pages/Register'
import OrderHistory from './pages/OrderHistory'
import Contact from './pages/Contact'
import Wishlist from './pages/Wishlist'
import SkinQuiz from './pages/SkinQuiz'
import Admin from './pages/Admin'
import NotFound from './pages/NotFound'

const TITLES = { '/products': 'Shop', '/cart': 'Bag', '/login': 'Sign in', '/register': 'Create account', '/orders': 'My orders', '/contact': 'Contact', '/wishlist': 'Wishlist', '/skin-quiz': 'Skin quiz', '/admin': 'Admin' }

// Sekme başlığı: "Shop | Rosé Beauty" gibi (ürün sayfası kendi adını yazar)
function TitleSync() {
  const { pathname } = useLocation()
  useEffect(() => {
    if (pathname.startsWith('/products/')) return
    const t = TITLES[pathname]
    document.title = t ? `${t} | Rosé Beauty` : pathname === '/' ? 'Rosé Beauty | Skincare & Makeup' : 'Rosé Beauty'
  }, [pathname])
  return null
}

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
    else window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <ScrollToTop />
      <TitleSync />
      <Navbar />
      <CartDrawer />
      <Box component="main" sx={{ flex: 1, '&:has(> .fill-main)': { display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)' } }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/orders" element={<RequireAuth><OrderHistory /></RequireAuth>} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/wishlist" element={<Wishlist />} />
          <Route path="/skin-quiz" element={<SkinQuiz />} />
          <Route path="/admin" element={<RequireAuth adminOnly><Admin /></RequireAuth>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Box>
      <Footer />
    </Box>
  )
}
