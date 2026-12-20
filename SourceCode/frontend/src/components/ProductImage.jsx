import { useState } from 'react'
import { Box, Typography } from '@mui/material'
import { resolveImage } from '../utils/images'
import { palette } from '../theme/theme'

// Görsel şeffaf zeminde durur, arkasında sayfanın rengi görünür (bg yalnızca yer tutucunun rengidir).
// Dosya yoksa ya da yüklenemezse ürünün adıyla yumuşak pembe bir yer tutucu gösterir
export default function ProductImage({ src, alt, label, ratio = '1 / 1', bg = palette.blush, sx, imgSx, rounded = 12 }) {
  const [failed, setFailed] = useState(false)
  const url = resolveImage(src)
  return (
    <Box sx={{ position: 'relative', aspectRatio: ratio, overflow: 'hidden', borderRadius: `${rounded}px`, ...sx }}>
      {url && !failed ? (
        <Box
          component="img"
          src={url}
          alt={alt}
          loading="lazy"
          onError={() => setFailed(true)}
          sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', transition: 'transform .6s ease', ...imgSx }}
        />
      ) : (
        <Box
          role="img"
          aria-label={alt}
          sx={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', p: 2, textAlign: 'center',
            background: `radial-gradient(circle at 30% 25%, ${palette.paper} 0%, ${bg} 55%, ${palette.pink} 100%)`, ...imgSx }}
        >
          {label !== null && (
            <Typography sx={{ fontWeight: 700, letterSpacing: '-0.02em', color: palette.muted, fontSize: { xs: '0.85rem', sm: '1rem' }, maxWidth: 220 }}>
              {label ?? alt}
            </Typography>
          )}
        </Box>
      )}
    </Box>
  )
}
