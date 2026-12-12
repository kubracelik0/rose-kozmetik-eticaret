import { Chip } from '@mui/material'
import { LOW_STOCK } from '../utils/format'
import { palette } from '../theme/theme'

export function badgeFor(product) {
  if (product.stock <= 0) return { label: 'Sold out', sx: { bgcolor: '#E9E7E6', color: palette.muted } }
  if (product.stock <= LOW_STOCK) return { label: `Only ${product.stock} left`, sx: { bgcolor: '#fff', color: 'var(--accent-ink)', border: `1px solid ${palette.rose}` } }
  if (product.bestseller) return { label: 'Bestseller', sx: { bgcolor: 'var(--badge-bg)', color: 'var(--badge-fg)', fontWeight: 600 } }
  return null
}

export default function StockChip({ stock, size = 'small' }) {
  if (stock <= 0) return <Chip size={size} label="Sold out" sx={{ bgcolor: '#E9E7E6' }} />
  if (stock <= LOW_STOCK) return <Chip size={size} label={`Only ${stock} left`} sx={{ bgcolor: palette.blush, color: palette.deep }} />
  return <Chip size={size} label="In stock" variant="outlined" sx={{ borderColor: palette.line }} />
}
