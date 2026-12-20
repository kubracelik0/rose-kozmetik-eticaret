import { Box, Typography } from '@mui/material'
import { SKIN_TYPES } from '../utils/skinTypes'
import { palette } from '../theme/theme'
import SkinTarotArt from './SkinTarotArt'
import { STAR, around } from './tarotShapes'

// Skin Quiz girişindeki tarot kartları: kemerli pencerede her cilt tipinin çizimi (SkinTarotArt.jsx)

// Kart zemini ve üzerindeki yazı
const PINK = [palette.checker, palette.ink]
const FUCHSIA = ['var(--fuchsia-fill)', '#fff']
const LILAC = [`color-mix(in srgb, ${palette.lavender} 78%, ${palette.cream})`, palette.ink]
const COLORS = { DRY: PINK, OILY: LILAC, COMBINATION: FUCHSIA, SENSITIVE: LILAC, NORMAL: PINK }

export default function SkinTarot({ type, sx }) {
  const [bg, ink] = COLORS[type]
  return (
    <Box sx={{ width: { xs: 104, md: 150 }, bgcolor: bg, color: ink, borderRadius: { xs: '12px', md: '16px' }, p: { xs: '5px', md: '7px' }, boxShadow: '0 12px 26px rgba(60,20,60,.22)', ...sx }}>
      <Box sx={{ position: 'relative', border: '1.5px solid currentColor', borderRadius: { xs: '8px', md: '10px' }, p: { xs: '7px', md: '10px' }, pb: { xs: '5px', md: '8px' }, textAlign: 'center' }}>
        {['left', 'right'].map((side) => (
          <Box key={side} component="svg" viewBox="0 0 24 24" aria-hidden sx={{ position: 'absolute', top: { xs: 5, md: 8 }, [side]: { xs: 5, md: 8 }, width: { xs: 9, md: 13 }, height: { xs: 9, md: 13 } }}><path d={STAR} fill="currentColor" /></Box>
        ))}
        <Box component="svg" viewBox="0 0 100 124" aria-hidden sx={{ display: 'block', width: '100%', bgcolor: palette.cream, border: '1.5px solid currentColor', borderRadius: '999px 999px 8px 8px' }}>
          <g transform="translate(50 64)" stroke="var(--c-lavender)" strokeWidth="1" opacity=".6">{around(16, <path d="M0-38V-90" />)}</g>
          <SkinTarotArt type={type} />
        </Box>
        <Typography sx={{ fontFamily: 'var(--font-script)', fontSize: { xs: '0.82rem', md: '1.15rem' }, lineHeight: 1.5, pt: { xs: 0.5, md: 0.75 }, whiteSpace: 'nowrap' }}>{SKIN_TYPES[type].label}</Typography>
      </Box>
    </Box>
  )
}
