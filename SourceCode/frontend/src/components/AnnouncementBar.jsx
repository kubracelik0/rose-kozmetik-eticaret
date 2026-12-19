import { Box, Typography } from '@mui/material'

const MESSAGES = ['Free shipping on every order', 'New: YSL Libre Eau de Parfum', 'Find your match with the Skin Quiz', '14-day easy returns']

// Üstte kayan duyuru şeridi
export default function AnnouncementBar() {
  const row = [...MESSAGES, ...MESSAGES]
  return (
    <Box sx={{ bgcolor: 'var(--c-bar)', color: 'var(--c-barInk)', overflow: 'hidden', py: 0.9, transition: 'background .3s' }} aria-label="Announcements">
      <Box sx={{ display: 'flex', width: 'max-content', animation: 'marquee 30s linear infinite', '&:hover': { animationPlayState: 'paused' } }}>
        {row.map((m, i) => (
          <Typography key={i} variant="body2" aria-hidden={i >= MESSAGES.length} sx={{ fontWeight: 500, px: 4, whiteSpace: 'nowrap', fontSize: 13 }}>
            {m} <Box component="span" sx={{ ml: 4, color: 'var(--fuchsia)' }}>✦</Box>
          </Typography>
        ))}
      </Box>
    </Box>
  )
}
