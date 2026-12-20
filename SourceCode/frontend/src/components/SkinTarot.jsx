import { Box, Typography } from '@mui/material'
import { SKIN_TYPES } from '../utils/skinTypes'
import { palette } from '../theme/theme'

// Skin Quiz girişindeki küçük tarot kartları: ince çerçeve, köşe pırıltıları ve cilt tipinin adı

const STAR = 'M12 0c.9 6.4 4.6 10.6 12 12-7.4 1.4-11.1 5.6-12 12-.9-6.4-4.6-10.6-12-12 7.4-1.4 11.1-5.6 12-12z'

// Kart zemini ve üzerindeki yazı
const PINK = [palette.checker, palette.ink]
const FUCHSIA = ['var(--fuchsia-fill)', '#fff']
const LILAC = [`color-mix(in srgb, ${palette.lavender} 78%, ${palette.cream})`, palette.ink]
const COLORS = { DRY: PINK, OILY: LILAC, COMBINATION: FUCHSIA, SENSITIVE: LILAC, NORMAL: PINK }

export default function SkinTarot({ type, sx }) {
  const [bg, ink] = COLORS[type]
  return (
    <Box sx={{ width: { xs: 94, md: 118 }, height: { xs: 116, md: 146 }, bgcolor: bg, color: ink, borderRadius: { xs: '12px', md: '14px' }, p: { xs: '5px', md: '6px' }, boxShadow: '0 12px 26px rgba(60,20,60,.22)', ...sx }}>
      <Box sx={{ position: 'relative', height: '100%', display: 'grid', placeItems: 'center', border: '1.5px solid currentColor', borderRadius: { xs: '8px', md: '9px' } }}>
        {['left', 'right'].map((side) => (
          <Box key={side} component="svg" viewBox="0 0 24 24" aria-hidden sx={{ position: 'absolute', top: { xs: 6, md: 8 }, [side]: { xs: 6, md: 8 }, width: { xs: 9, md: 12 }, height: { xs: 9, md: 12 } }}><path d={STAR} fill="currentColor" /></Box>
        ))}
        <Typography sx={{ fontFamily: 'var(--font-script)', fontSize: { xs: '0.8rem', md: '1rem' }, lineHeight: 1.5, whiteSpace: 'nowrap' }}>{SKIN_TYPES[type].label}</Typography>
      </Box>
    </Box>
  )
}
