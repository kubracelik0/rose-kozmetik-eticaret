import { useEffect, useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { Alert, Box, Button, Divider, LinearProgress, Rating, Skeleton, Stack, TextField, Typography } from '@mui/material'
import api from '../api/axios'
import useApi from '../utils/useApi'
import { useAuth } from '../context/AuthContext'
import { useNotify } from '../context/SnackbarContext'
import { apiError, formatDate } from '../utils/format'
import { palette } from '../theme/theme'
import Stars from './Stars'
import VerifiedBadge from './VerifiedBadge'
import { Sparkle } from './Decor'

const MIN_LENGTH = 5

// Ortalama puan + 5'ten 1'e yıldız dağılımı
function Summary({ data }) {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '190px 1fr' }, gap: 3, alignItems: 'center', bgcolor: palette.gray, borderRadius: 4, p: 3, mb: 4 }}>
      <Box sx={{ textAlign: 'center' }}>
        <Typography sx={{ fontFamily: 'var(--font-display)', fontSize: '3.4rem', lineHeight: 1, color: 'var(--fuchsia)' }}>{data.averageRating.toFixed(1)}</Typography>
        <Stars value={data.averageRating} size="medium" sx={{ justifyContent: 'center', mt: 1 }} />
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{data.reviewCount} {data.reviewCount === 1 ? 'review' : 'reviews'}</Typography>
      </Box>
      <Stack spacing={1}>
        {[5, 4, 3, 2, 1].map((star) => {
          const n = data.distribution[star] || 0
          return (
            <Stack key={star} direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
              <Typography variant="body2" sx={{ width: 28, fontWeight: 600 }}>{star} ★</Typography>
              <LinearProgress variant="determinate" value={data.reviewCount ? (n / data.reviewCount) * 100 : 0} aria-label={`${star} star reviews: ${n}`}
                sx={{ flexGrow: 1, height: 10, borderRadius: 999, bgcolor: palette.pink, '& .MuiLinearProgress-bar': { bgcolor: 'var(--fuchsia)', borderRadius: 999 } }} />
              <Typography variant="body2" color="text.secondary" sx={{ width: 20, textAlign: 'right' }}>{n}</Typography>
            </Stack>
          )
        })}
      </Stack>
    </Box>
  )
}

// Yeni yorum ya da mevcut yorumu düzenleme formu
function ReviewForm({ productId, review, onSaved, onCancel }) {
  const notify = useNotify()
  const [rating, setRating] = useState(review?.rating ?? null)
  const [title, setTitle] = useState(review?.title ?? '')
  const [comment, setComment] = useState(review?.comment ?? '')
  const [touched, setTouched] = useState(false)
  const [saving, setSaving] = useState(false)
  const tooShort = comment.trim().length < MIN_LENGTH

  const submit = async (e) => {
    e.preventDefault()
    setTouched(true)
    if (!rating || tooShort) return
    setSaving(true)
    const body = { rating, title: title.trim() || null, comment: comment.trim() }
    try {
      if (review) await api.put(`/reviews/${review.id}`, body)
      else await api.post(`/products/${productId}/reviews`, body)
      notify(review ? 'Review updated' : 'Thank you for your review! 💗')
      onSaved()
    } catch (err) {
      notify(apiError(err), 'error')
      if (err.response?.status === 409) onSaved()
    } finally {
      setSaving(false)
    }
  }

  return (
    <Box component="form" onSubmit={submit} noValidate sx={{ border: 1.5, borderColor: 'divider', borderRadius: 4, p: 3, mb: 4 }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: 'center', mb: 1.5 }}>
        <Typography variant="h6">{review ? 'Edit your review' : 'Write a review'}</Typography>
        <Sparkle size={16} />
      </Stack>
      <Rating name="review-rating" value={rating} onChange={(_, v) => setRating(v)} size="large"
        sx={{ color: 'var(--fuchsia)', '& .MuiRating-iconEmpty': { color: 'var(--c-rose)' } }} />
      {touched && !rating && <Typography variant="caption" color="error" role="alert" sx={{ display: 'block' }}>Please choose a star rating</Typography>}
      <Stack spacing={2} sx={{ mt: 2 }}>
        <TextField label="Title (optional)" value={title} onChange={(e) => setTitle(e.target.value)} fullWidth slotProps={{ htmlInput: { maxLength: 120 } }} />
        <TextField label="Your review" value={comment} onChange={(e) => setComment(e.target.value)} required fullWidth multiline minRows={3}
          error={touched && tooShort} helperText={touched && tooShort ? `Please write at least ${MIN_LENGTH} characters` : `${comment.length}/2000`}
          slotProps={{ htmlInput: { maxLength: 2000 } }} />
        <Stack direction="row" spacing={1.5}>
          <Button type="submit" variant="contained" loading={saving}>{review ? 'Save changes' : 'Post review'}</Button>
          {onCancel && <Button onClick={onCancel} color="inherit">Cancel</Button>}
        </Stack>
      </Stack>
    </Box>
  )
}

export default function ProductReviews({ productId, onSummary }) {
  const { user } = useAuth()
  const notify = useNotify()
  const { data, error, reload } = useApi(`/products/${productId}/reviews`)
  const [editing, setEditing] = useState(false)

  useEffect(() => {
    if (data) onSummary?.({ averageRating: data.averageRating, reviewCount: data.reviewCount })
  }, [data, onSummary])

  if (error) return <Alert severity="error" action={<Button color="inherit" onClick={reload}>Try again</Button>}>{error}</Alert>
  if (!data) return <Skeleton variant="rounded" height={160} />

  const mine = user?.id != null ? data.reviews.find((r) => r.userId === user.id) : null

  const remove = async () => {
    try {
      await api.delete(`/reviews/${mine.id}`)
      notify('Your review was deleted', 'info')
      setEditing(false)
      reload()
    } catch (err) {
      notify(apiError(err), 'error')
    }
  }

  return (
    <Box>
      {data.reviewCount > 0 && <Summary data={data} />}

      {!user ? (
        <Alert severity="info" icon={false} sx={{ mb: 4, bgcolor: palette.blush, color: 'text.primary' }}>
          Tried this one? <RouterLink to="/login" state={{ from: `/products/${productId}` }}>Sign in</RouterLink> to write a review.
        </Alert>
      ) : !mine ? (
        <ReviewForm key="new" productId={productId} onSaved={reload} />
      ) : editing ? (
        <ReviewForm key={mine.id} productId={productId} review={mine} onSaved={() => { setEditing(false); reload() }} onCancel={() => setEditing(false)} />
      ) : null}

      {data.reviews.length === 0 ? (
        <Typography color="text.secondary">No reviews yet. Be the first to share your thoughts!</Typography>
      ) : (
        <Stack divider={<Divider flexItem />} spacing={3}>
          {data.reviews.map((r) => (
            <Box key={r.id}>
              <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', flexWrap: 'wrap', rowGap: 0.5 }}>
                <Stars value={r.rating} />
                {r.title && <Typography sx={{ fontWeight: 600 }}>{r.title}</Typography>}
              </Stack>
              <Typography sx={{ mt: 1, whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>{r.comment}</Typography>
              <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexWrap: 'wrap', rowGap: 0.5, mt: 1 }}>
                <Typography variant="caption" color="text.secondary">{r.author} · {formatDate(r.createdAt)}</Typography>
                {r.verifiedBuyer && <VerifiedBadge />}
                {r.id === mine?.id && !editing && (
                  <>
                    <Button size="small" onClick={() => setEditing(true)}>Edit</Button>
                    <Button size="small" color="error" onClick={remove}>Delete</Button>
                  </>
                )}
              </Stack>
            </Box>
          ))}
        </Stack>
      )}
    </Box>
  )
}
