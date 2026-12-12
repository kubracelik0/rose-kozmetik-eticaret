import { Container } from '@mui/material'

// Sayfa içeriği için ortak kapsayıcı
export default function Page({ children, maxWidth = 'lg', sx }) {
  return (
    <Container maxWidth={maxWidth} sx={{ py: { xs: 3, md: 5 }, ...sx }} className="fade-in">
      {children}
    </Container>
  )
}
