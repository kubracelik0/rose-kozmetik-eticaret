import { Box, Typography } from '@mui/material'
import { palette } from '../theme/theme'

const MESSAGES = ['Free shipping on every order', 'New: Pink Blossom Eau de Parfum', 'Cruelty-free, always', '14-day easy returns']

// Üstte kayan duyuru şeridi
export default function AnnouncementBar() {
  const row = [...MESSAGES, ...MESSAGES]
  return (
    <Box sx={{ bgcolor: palette.pink, overflow: 'hidden', py: 0.9 }} aria-label="Announcements">
      <Box sx={{ display: 'flex', width: 'max-content', animation: 'marquee 30s linear infinite', '&:hover': { animationPlayState: 'paused' } }}>
        {row.map((m, i) => (
          <Typography key={i} variant="body2" aria-hidden={i >= MESSAGES.length} sx={{ fontWeight: 500, px: 4, whiteSpace: 'nowrap', fontSize: 13 }}>
            {m} <Box component="span" sx={{ ml: 4, color: 'var(--mark)' }}>✦</Box>
          </Typography>
        ))}
      </Box>
    </Box>
  )
}
