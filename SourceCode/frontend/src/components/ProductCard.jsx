import { Link as RouterLink } from 'react-router-dom'
import { Box, Typography, IconButton, Button, Chip, Tooltip } from '@mui/material'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import FavoriteIcon from '@mui/icons-material/Favorite'
import ProductImage from './ProductImage'
import Stars from './Stars'
import { badgeFor } from './StockChip'
import { palette } from '../theme/theme'
import { formatPrice } from '../utils/format'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useNotify } from '../context/SnackbarContext'

// Kısa slogan: açıklamanın ilk cümlesi
const tagline = (p) => (p.description || '').split(/(?<=[.!?])\s/)[0]

export default function ProductCard({ product }) {
  const { addItem, openDrawer } = useCart()
  const wishlist = useWishlist()
  const notify = useNotify()
  const loved = wishlist.has(product.id)
  const badge = badgeFor(product)

  const handleAdd = (e) => {
    e.preventDefault()
    const added = addItem(product, 1)
    if (added > 0) openDrawer()
    else notify('No more of this one in stock', 'warning')
  }

  const handleLove = (e) => {
    e.preventDefault()
    const added = wishlist.toggle(product.id)
    notify(added ? 'Saved to your wishlist ♡' : 'Removed from wishlist', 'info')
  }

  return (
    <Box
      component={RouterLink}
      to={`/products/${product.id}`}
      sx={{
        display: 'flex', flexDirection: 'column', textDecoration: 'none', color: 'inherit', height: '100%',
        '&:hover img': { transform: 'scale(1.05)' },
        '&:hover .quick-add, &:focus-within .quick-add': { opacity: 1, transform: 'none' },
      }}
    >
      <Box sx={{ position: 'relative' }}>
        <ProductImage src={product.imageUrl} alt={product.name} />
        {badge && (
          <Chip size="small" label={badge.label} sx={{ position: 'absolute', top: 12, left: 12, height: 24, fontSize: 12, ...badge.sx }} />
        )}
        <Tooltip title={loved ? 'Remove from wishlist' : 'Add to wishlist'}>
          <IconButton
            onClick={handleLove}
            aria-label={loved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            aria-pressed={loved}
            size="small"
            sx={{ position: 'absolute', top: 8, right: 8, bgcolor: palette.glass, '&:hover': { bgcolor: 'background.paper' } }}
          >
            {loved ? <FavoriteIcon fontSize="small" sx={{ color: 'var(--fuchsia)' }} /> : <FavoriteBorderIcon fontSize="small" />}
          </IconButton>
        </Tooltip>
        {product.stock > 0 && (
          <Button
            className="quick-add"
            onClick={handleAdd}
            variant="contained"
            size="small"
            aria-label={`Add ${product.name} to bag`}
            sx={{
              position: 'absolute', left: 12, right: 12, bottom: 12,
              opacity: { xs: 1, md: 0 }, transform: { xs: 'none', md: 'translateY(8px)' }, transition: 'all .25s ease',
            }}
          >
            Add to bag<Box component="span" sx={{ display: { xs: 'none', sm: 'inline' }, whiteSpace: 'pre' }}> — {formatPrice(product.price)}</Box>
          </Button>
        )}
      </Box>
      <Box sx={{ pt: 1.75, display: 'flex', flexDirection: { xs: 'column', sm: 'row' }, justifyContent: 'space-between', gap: { xs: 0.5, sm: 1.5 }, alignItems: 'flex-start' }}>
        <Box sx={{ minWidth: 0 }}>
          <Typography sx={{ fontWeight: 600, lineHeight: 1.3, fontSize: { xs: '0.92rem', sm: '1rem' } }}>{product.name}</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 0.25, display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {tagline(product)}
          </Typography>
          {product.reviewCount > 0 && <Stars value={product.averageRating} count={product.reviewCount} sx={{ mt: 0.5 }} />}
        </Box>
        <Typography sx={{ fontWeight: 600, whiteSpace: 'nowrap', fontSize: { xs: '0.92rem', sm: '1rem' } }}>{formatPrice(product.price)}</Typography>
      </Box>
    </Box>
  )
}
