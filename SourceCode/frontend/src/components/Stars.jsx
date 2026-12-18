import { Rating, Stack, Typography } from '@mui/material'

// Salt okunur yıldızlar + isteğe bağlı yorum sayısı
export default function Stars({ value, count, size = 'small', sx }) {
  return (
    <Stack direction="row" spacing={0.5} sx={{ alignItems: 'center', ...sx }}>
      <Rating value={Number(value) || 0} precision={0.1} readOnly size={size}
        sx={{ color: 'var(--fuchsia)', fontSize: size === 'small' ? '1rem' : undefined, '& .MuiRating-iconEmpty': { color: 'var(--c-rose)' } }} />
      {count != null && <Typography component="span" variant="body2" color="text.secondary" aria-label={`${count} reviews`}>({count})</Typography>}
    </Stack>
  )
}
