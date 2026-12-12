import { Box, CircularProgress, Typography } from '@mui/material'

export default function Loading({ text = 'Loading…' }) {
  return (
    <Box role="status" sx={{ py: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
      <CircularProgress size={28} color="inherit" />
      <Typography color="text.secondary" variant="body2">{text}</Typography>
    </Box>
  )
}
