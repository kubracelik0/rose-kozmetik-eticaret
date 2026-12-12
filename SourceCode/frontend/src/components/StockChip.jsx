import { Chip } from '@mui/material'
import { LOW_STOCK } from '../utils/format'

export default function StockChip({ stock, size = 'small' }) {
  if (stock <= 0) return <Chip size={size} label="Tükendi" color="default" />
  if (stock <= LOW_STOCK) return <Chip size={size} label={`Son ${stock} ürün!`} color="warning" />
  return <Chip size={size} label="Stokta" color="success" variant="outlined" />
}
