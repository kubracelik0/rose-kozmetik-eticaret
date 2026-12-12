import { Box } from '@mui/material'
import ProductCard from './ProductCard'

export default function ProductGrid({ products }) {
  return (
    <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr 1fr', sm: 'repeat(3, 1fr)', md: 'repeat(4, 1fr)' } }}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </Box>
  )
}
