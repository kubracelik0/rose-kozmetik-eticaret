import { Box, Typography } from '@mui/material'
import { SKIN_TYPES } from '../utils/skinTypes'
import { palette } from '../theme/theme'

// Skin Quiz girişindeki tarot kartları: kemerli pencerede her cilt tipinin simgesi (skinTypes.js emojilerinin çizimi)

const STAR = 'M12 0c.9 6.4 4.6 10.6 12 12-7.4 1.4-11.1 5.6-12 12-.9-6.4-4.6-10.6-12-12 7.4-1.4 11.1-5.6 12-12z'
const Star = ({ x, y, size, fill }) => <path d={STAR} fill={fill} transform={`translate(${x - size / 2} ${y - size / 2}) scale(${size / 24})`} />
const around = (n, draw) => Array.from({ length: n }, (_, i) => <g key={i} transform={`rotate(${(360 / n) * i})`}>{draw}</g>)

const ART = {
  DRY: (
    <>
      <g fill="none" stroke="#6DB58C" strokeWidth="11" strokeLinecap="round" strokeLinejoin="round">
        <path d="M50 92V48" strokeWidth="20" /><path d="M46 74H29V60" /><path d="M54 66H71V50" />
      </g>
      <path d="M46 50v5M54 60v5M46 70v5M54 78v5M29 62v4M71 53v4" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      <g transform="translate(50 36)">{around(5, <circle cy="-6" r="5" fill="#F27DB2" />)}<circle r="3.6" fill="#FFD66B" /></g>
      <path d="M35 92h30l-4 20H39z" fill="#E0197A" /><rect x="32" y="87" width="36" height="8" rx="3" fill="#B8125F" />
    </>
  ),
  OILY: (
    <>
      <Star x={49} y={64} size={60} fill="#E0197A" />
      <Star x={49} y={64} size={26} fill="#FFD3E6" />
      <Star x={76} y={38} size={20} fill="#FFC94D" />
      <Star x={25} y={92} size={16} fill="#B795EA" />
      <Star x={73} y={94} size={12} fill="#F27DB2" />
    </>
  ),
  COMBINATION: (
    <>
      <path d="M50 36a28 28 0 0 0 0 56z" fill="#FFD66B" /><path d="M50 36a28 28 0 0 1 0 56z" fill="#9A78D8" />
      <g fill="#F2B63C"><circle cx="38" cy="56" r="4.5" /><circle cx="42" cy="76" r="3" /></g>
      <g fill="#7F5CC2"><circle cx="62" cy="54" r="3" /><circle cx="64" cy="73" r="5" /></g>
      <Star x={22} y={40} size={13} fill="#E0197A" />
      <Star x={79} y={94} size={15} fill="#F27DB2" />
    </>
  ),
  SENSITIVE: (
    <>
      <g transform="translate(50 64)">
        {around(5, <path d="M0 0C-17-9-15-30-5-32L0-27 5-32C15-30 17-9 0 0z" fill="#F58FBC" stroke="#fff" strokeWidth="1.5" />)}
        {around(5, <g transform="rotate(36)"><path d="M0 0V-12" stroke="#E0197A" strokeWidth="1.6" /><circle cy="-13" r="2" fill="#E0197A" /></g>)}
        <circle r="5" fill="#FFD66B" />
      </g>
      <path d="M22 98c5-6 10-5 12-1-4 5-9 5-12 1zM70 103c3-6 8-7 11-4-2 5-7 7-11 4z" fill="#F9B4D2" />
    </>
  ),
  NORMAL: (
    <>
      <path d="M50 66v46" stroke="#5FA87F" strokeWidth="5" strokeLinecap="round" />
      <path d="M50 110C30 108 26 92 27 80c14 4 22 14 23 30zM50 110c20-2 24-18 23-30-14 4-22 14-23 30z" fill="#7CC29A" />
      <path d="M29 36c8 2 13 6 21 14 8-8 13-12 21-14 4 22-4 38-21 38S25 58 29 36z" fill="#E0197A" />
      <path d="M50 30c9 9 12 18 12 26 0 10-5 18-12 18s-12-8-12-18c0-8 3-17 12-26z" fill="#F27DB2" />
    </>
  ),
}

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
          {ART[type]}
        </Box>
        <Typography sx={{ fontFamily: 'var(--font-script)', fontSize: { xs: '0.82rem', md: '1.15rem' }, lineHeight: 1.5, pt: { xs: 0.5, md: 0.75 }, whiteSpace: 'nowrap' }}>{SKIN_TYPES[type].label}</Typography>
      </Box>
    </Box>
  )
}
