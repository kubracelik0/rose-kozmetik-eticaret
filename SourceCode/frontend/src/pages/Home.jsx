import { Link as RouterLink } from 'react-router-dom'
import { Box, Typography, Button, Stack } from '@mui/material'

export default function Home() {
  return (
    <Box
      sx={{
        borderRadius: 6,
        p: { xs: 4, md: 8 },
        background: 'linear-gradient(135deg, #FCE4EC 0%, #F8BBD0 60%, #F48FB1 100%)',
        textAlign: 'center',
      }}
    >
      <Typography variant="h3" color="primary.dark" gutterBottom>
        Işıltını keşfet ✨
      </Typography>
      <Typography variant="h6" color="text.secondary" sx={{ mb: 4 }}>
        Makyaj, cilt bakımı ve parfümde en sevilen ürünler burada.
      </Typography>
      <Stack direction="row" spacing={2} sx={{ justifyContent: 'center' }}>
        <Button variant="contained" size="large" component={RouterLink} to="/products">
          Alışverişe Başla
        </Button>
        <Button variant="outlined" size="large" component={RouterLink} to="/register">
          Üye Ol
        </Button>
      </Stack>
    </Box>
  )
}
