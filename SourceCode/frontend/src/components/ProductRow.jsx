import { useRef } from 'react'
import { Box, IconButton, Stack } from '@mui/material'
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew'
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos'
import ProductCard from './ProductCard'

// Yatay kaydırılabilir ürün şeridi (carousel)
export default function ProductRow({ products, label = 'Products' }) {
  const ref = useRef(null)
  const scroll = (dir) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: 'smooth' })
  return (
    <Box sx={{ position: 'relative' }}>
      <Stack direction="row" spacing={1} sx={{ position: 'absolute', top: -64, right: 0, display: { xs: 'none', md: 'flex' } }}>
        <IconButton onClick={() => scroll(-1)} aria-label={`Scroll ${label} left`} sx={{ border: 1, borderColor: 'divider' }}><ArrowBackIosNewIcon fontSize="small" /></IconButton>
        <IconButton onClick={() => scroll(1)} aria-label={`Scroll ${label} right`} sx={{ border: 1, borderColor: 'divider' }}><ArrowForwardIosIcon fontSize="small" /></IconButton>
      </Stack>
      <Box
        ref={ref}
        className="no-scrollbar"
        role="list"
        aria-label={label}
        sx={{ display: 'grid', gridAutoFlow: 'column', gridAutoColumns: { xs: '62%', sm: '38%', md: 'calc((100% - 72px) / 4)' },
          gap: { xs: 2, md: 3 }, overflowX: 'auto', scrollSnapType: 'x mandatory', pb: 1 }}
      >
        {products.map((p) => (
          <Box key={p.id} role="listitem" sx={{ scrollSnapAlign: 'start' }}>
            <ProductCard product={p} />
          </Box>
        ))}
      </Box>
    </Box>
  )
}
