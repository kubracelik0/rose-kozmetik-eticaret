import { Box, Typography } from '@mui/material'
import { SKIN_TYPES } from '../utils/skinTypes'
import { palette } from '../theme/theme'

// Skin Quiz girişindeki küçük tarot kartları: ince çerçeve, köşe pırıltıları ve cilt tipinin adı

const STAR = 'M12 0c.9 6.4 4.6 10.6 12 12-7.4 1.4-11.1 5.6-12 12-.9-6.4-4.6-10.6-12-12 7.4-1.4 11.1-5.6 12-12z'

// Her kartın kendi pasteli var
const COLORS = { DRY: palette.butter, OILY: palette.mint, COMBINATION: palette.checker, SENSITIVE: palette.lavender, NORMAL: palette.peach }

export default function SkinTarot({ type, sx }) {
  return (
    <Box sx={{ width: { xs: 94, md: 118 }, height: { xs: 116, md: 146 }, bgcolor: COLORS[type], color: palette.ink, borderRadius: { xs: '12px', md: '14px' }, p: { xs: '5px', md: '6px' }, boxShadow: '0 12px 26px rgba(60,20,60,.22)', ...sx }}>
      <Box sx={{ position: 'relative', height: '100%', display: 'grid', placeItems: 'center', border: '1.5px solid currentColor', borderRadius: { xs: '8px', md: '9px' } }}>
        {['left', 'right'].map((side) => (
          <Box key={side} component="svg" viewBox="0 0 24 24" aria-hidden sx={{ position: 'absolute', top: { xs: 6, md: 8 }, [side]: { xs: 6, md: 8 }, width: { xs: 9, md: 12 }, height: { xs: 9, md: 12 } }}><path d={STAR} fill="currentColor" /></Box>
        ))}
        <Typography sx={{ fontFamily: 'var(--font-script)', fontSize: { xs: '0.8rem', md: '1rem' }, lineHeight: 1.5, whiteSpace: 'nowrap' }}>{SKIN_TYPES[type].label}</Typography>
      </Box>
    </Box>
  )
}
