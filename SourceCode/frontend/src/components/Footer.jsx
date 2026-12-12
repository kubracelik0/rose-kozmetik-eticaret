import { Box, Typography } from '@mui/material'
import FavoriteIcon from '@mui/icons-material/Favorite'

const YEAR = new Date().getFullYear()

export default function Footer() {
  return (
    <Box component="footer" sx={{ bgcolor: 'secondary.light', py: 3, textAlign: 'center', mt: 4 }}>
      <Typography variant="body2" color="text.secondary">
        © {YEAR} Rosé Beauty · Güzelliğin pembe hali{' '}
        <FavoriteIcon sx={{ fontSize: 14, color: 'primary.main', verticalAlign: 'middle' }} />
      </Typography>
    </Box>
  )
}
