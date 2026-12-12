import { Box, CircularProgress, Typography } from '@mui/material'

export default function Loading({ text = 'Yükleniyor...' }) {
  return (
    <Box role="status" sx={{ py: 8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
      <CircularProgress color="primary" />
      <Typography color="text.secondary">{text}</Typography>
    </Box>
  )
}
