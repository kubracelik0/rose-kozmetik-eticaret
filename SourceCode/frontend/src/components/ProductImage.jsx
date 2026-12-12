import { useState } from 'react'
import { Box } from '@mui/material'
import SpaIcon from '@mui/icons-material/Spa'

// Ürün görseli; resim yoksa ya da yüklenemezse pembe bir yer tutucu gösterir
export default function ProductImage({ src, alt, sx }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return (
      <Box
        role="img"
        aria-label={alt}
        sx={{
          aspectRatio: '1 / 1',
          display: 'grid',
          placeItems: 'center',
          background: 'linear-gradient(135deg, #FCE4EC, #F8BBD0)',
          color: 'primary.main',
          ...sx,
        }}
      >
        <SpaIcon sx={{ fontSize: 64 }} />
      </Box>
    )
  }
  return (
    <Box
      component="img"
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
      sx={{ aspectRatio: '1 / 1', width: '100%', objectFit: 'cover', display: 'block', ...sx }}
    />
  )
}
