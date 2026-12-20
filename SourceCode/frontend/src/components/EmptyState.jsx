import { Box, Typography } from '@mui/material'
import { palette } from '../theme/theme'

export default function EmptyState({ icon, title, text, action }) {
  return (
    <Box sx={{ py: { xs: 6, md: 9 }, px: 3, textAlign: 'center', borderRadius: 4, bgcolor: palette.blush }}>
      {icon && <Box sx={{ mb: 1.5, '& svg': { fontSize: 44 } }}>{icon}</Box>}
      <Typography variant="h5" sx={{ fontFamily: 'var(--font-heading)', fontStyle: 'var(--heading-style)', fontWeight: 'var(--heading-weight)', color: 'var(--fuchsia)' }}>{title}</Typography>
      {text && <Typography color="text.secondary" sx={{ mt: 0.75 }}>{text}</Typography>}
      {action && <Box sx={{ mt: 3 }}>{action}</Box>}
    </Box>
  )
}
