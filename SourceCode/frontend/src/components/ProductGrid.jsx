import { Box } from '@mui/material'
import ProductCard from './ProductCard'
import Reveal from './Reveal'

export default function ProductGrid({ products, columns = { xs: 2, sm: 3, md: 4 } }) {
  return (
    <Box sx={{
      display: 'grid', columnGap: { xs: 2, md: 3 }, rowGap: { xs: 4, md: 5 },
      gridTemplateColumns: { xs: `repeat(${columns.xs}, 1fr)`, sm: `repeat(${columns.sm}, 1fr)`, md: `repeat(${columns.md}, 1fr)` },
    }}>
      {products.map((p, i) => (
        <Reveal key={p.id} delay={(i % 4) * 70}>
          <ProductCard product={p} />
        </Reveal>
      ))}
    </Box>
  )
}
