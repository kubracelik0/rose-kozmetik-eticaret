import { Typography } from '@mui/material'

export default function PageTitle({ children, subtitle }) {
  return (
    <>
      <Typography variant="h4" color="primary" gutterBottom>{children}</Typography>
      {subtitle && <Typography color="text.secondary" sx={{ mb: 3 }}>{subtitle}</Typography>}
    </>
  )
}
