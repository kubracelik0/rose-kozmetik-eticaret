import { Link as RouterLink } from 'react-router-dom'
import { Box, Breadcrumbs, Link, Typography } from '@mui/material'
import NavigateNextIcon from '@mui/icons-material/NavigateNext'

// Sayfa başlığı + "Ana Sayfa > ..." yol gösterici
export default function PageHeader({ title, subtitle, crumbs = [], action }) {
  return (
    <Box sx={{ mb: 3 }}>
      <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />} aria-label="Sayfa yolu" sx={{ mb: 1 }}>
        <Link component={RouterLink} to="/" underline="hover" color="text.secondary">
          Ana Sayfa
        </Link>
        {crumbs.map((c) =>
          c.to ? (
            <Link key={c.label} component={RouterLink} to={c.to} underline="hover" color="text.secondary">
              {c.label}
            </Link>
          ) : (
            <Typography key={c.label} color="text.primary" sx={{ maxWidth: 260 }} noWrap>
              {c.label}
            </Typography>
          ),
        )}
      </Breadcrumbs>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
        <Box>
          <Typography variant="h4" component="h1" color="primary.dark">
            {title}
          </Typography>
          {subtitle && <Typography color="text.secondary">{subtitle}</Typography>}
        </Box>
        {action}
      </Box>
    </Box>
  )
}
