import { Link as RouterLink } from 'react-router-dom'
import { Box, Breadcrumbs, Link, Typography } from '@mui/material'

// Sayfa başlığı + "Home / ..." yol gösterici
export default function PageHeader({ title, subtitle, crumbs = [], action }) {
  return (
    <Box sx={{ mb: { xs: 3, md: 4 } }}>
      {crumbs.length > 0 && (
        <Breadcrumbs separator="/" aria-label="Breadcrumb" sx={{ mb: 1.5, fontSize: 13, color: 'text.secondary' }}>
          <Link component={RouterLink} to="/" underline="hover" color="inherit">Home</Link>
          {crumbs.map((c) =>
            c.to ? (
              <Link key={c.label} component={RouterLink} to={c.to} underline="hover" color="inherit">{c.label}</Link>
            ) : (
              <Typography key={c.label} color="text.primary" sx={{ fontSize: 13, maxWidth: 260 }} noWrap>{c.label}</Typography>
            ),
          )}
        </Breadcrumbs>
      )}
      {title && (
        <Box sx={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 2, flexWrap: 'wrap' }}>
          <Box>
            <Typography variant="h3" component="h1" sx={{ fontSize: { xs: '2rem', md: '2.75rem' }, color: 'var(--fuchsia)' }}>{title}</Typography>
            {subtitle && <Typography color="text.secondary" sx={{ mt: 0.5 }}>{subtitle}</Typography>}
          </Box>
          {action}
        </Box>
      )}
    </Box>
  )
}
