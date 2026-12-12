import { Box, Typography } from '@mui/material'

// Liste boşken gösterilen sevimli kutu
export default function EmptyState({ icon, title, text, action }) {
  return (
    <Box
      sx={{
        py: 6,
        px: 3,
        textAlign: 'center',
        borderRadius: 4,
        border: '2px dashed',
        borderColor: 'primary.light',
        bgcolor: 'rgba(248, 187, 208, 0.15)',
      }}
    >
      {icon && <Box sx={{ color: 'primary.main', mb: 1, '& svg': { fontSize: 56 } }}>{icon}</Box>}
      <Typography variant="h6" color="primary.dark">{title}</Typography>
      {text && <Typography color="text.secondary" sx={{ mt: 0.5 }}>{text}</Typography>}
      {action && <Box sx={{ mt: 2 }}>{action}</Box>}
    </Box>
  )
}
