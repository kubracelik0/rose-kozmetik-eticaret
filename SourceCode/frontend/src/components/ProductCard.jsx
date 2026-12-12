import { Link as RouterLink } from 'react-router-dom'
import { Card, CardActionArea, CardContent, CardActions, Typography, Button, Box } from '@mui/material'
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart'
import ProductImage from './ProductImage'
import StockChip from './StockChip'
import { formatPrice } from '../utils/format'
import { useCart } from '../context/CartContext'
import { useNotify } from '../context/SnackbarContext'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const notify = useNotify()

  const handleAdd = () => {
    const added = addItem(product, 1)
    if (added > 0) notify(`${product.name} sepete eklendi 💗`)
    else notify('Bu üründen stokta daha fazla yok', 'warning')
  }

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: 'transform .2s, box-shadow .2s',
      '&:hover': { transform: 'translateY(-4px)', boxShadow: '0 12px 28px rgba(233, 30, 140, 0.16)' } }}>
      <CardActionArea component={RouterLink} to={`/products/${product.id}`} sx={{ flexGrow: 1, alignItems: 'stretch' }}>
        <ProductImage src={product.imageUrl} alt={product.name} />
        <CardContent>
          <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase', letterSpacing: 1 }}>
            {product.brand}
          </Typography>
          <Typography variant="subtitle1" sx={{ fontWeight: 600, lineHeight: 1.3, minHeight: '2.6em' }}>
            {product.name}
          </Typography>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 0.5, mt: 1 }}>
            <Typography variant="h6" color="primary.main" sx={{ fontSize: { xs: '1.05rem', sm: '1.25rem' } }}>{formatPrice(product.price)}</Typography>
            <StockChip stock={product.stock} />
          </Box>
        </CardContent>
      </CardActionArea>
      <CardActions sx={{ px: 2, pb: 2 }}>
        <Button fullWidth variant="contained" startIcon={<AddShoppingCartIcon />} disabled={product.stock <= 0} onClick={handleAdd}
          sx={{ whiteSpace: 'nowrap', px: { xs: 1, sm: 2.75 }, '& .MuiButton-startIcon': { display: { xs: 'none', sm: 'inherit' } } }}>
          {product.stock <= 0 ? 'Tükendi' : 'Sepete Ekle'}
        </Button>
      </CardActions>
    </Card>
  )
}
