import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, IconButton, Stack, Tooltip, Typography } from '@mui/material'
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined'
import StarOutlineIcon from '@mui/icons-material/StarBorder'
import api from '../../api/axios'
import useApi from '../../utils/useApi'
import { useNotify } from '../../context/SnackbarContext'
import { apiError, formatDate } from '../../utils/format'
import Loading from '../../components/Loading'
import EmptyState from '../../components/EmptyState'
import Stars from '../../components/Stars'
import VerifiedBadge from '../../components/VerifiedBadge'

export default function AdminReviews({ onChange }) {
  const notify = useNotify()
  const { data, loading, error, setData } = useApi('/reviews')
  const [toDelete, setToDelete] = useState(null)

  const confirmDelete = async () => {
    const r = toDelete
    setToDelete(null)
    try {
      await api.delete(`/reviews/${r.id}`)
      setData((list) => list.filter((x) => x.id !== r.id))
      notify('Review deleted', 'info')
      onChange?.()
    } catch (err) {
      notify(apiError(err), 'error')
    }
  }

  if (loading) return <Loading />
  if (error) return <Alert severity="error">{error}</Alert>
  if (data.length === 0) return <EmptyState icon={<StarOutlineIcon />} title="No reviews yet" text="Customer reviews will show up here." />

  return (
    <>
      <Typography color="text.secondary" sx={{ mb: 2 }}>{data.length} {data.length === 1 ? 'review' : 'reviews'}</Typography>
      <Stack spacing={2}>
        {data.map((r) => (
          <Box key={r.id} sx={{ border: 1, borderColor: 'divider', borderRadius: 3, p: 2.5 }}>
            <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'flex-start', gap: 1 }}>
              <Box sx={{ minWidth: 0 }}>
                <Typography variant="body2" color="text.secondary">
                  <Box component={RouterLink} to={`/products/${r.productId}`} sx={{ color: 'text.primary', fontWeight: 600 }}>{r.productName}</Box>
                  {' · '}{r.author} · {formatDate(r.createdAt)}
                </Typography>
                <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center', flexWrap: 'wrap', rowGap: 0.5, mt: 1 }}>
                  <Stars value={r.rating} />
                  {r.title && <Typography sx={{ fontWeight: 600 }}>{r.title}</Typography>}
                  {r.verifiedBuyer && <VerifiedBadge />}
                </Stack>
                <Typography sx={{ mt: 0.75, whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>{r.comment}</Typography>
              </Box>
              <Tooltip title="Delete review">
                <IconButton onClick={() => setToDelete(r)} aria-label={`Delete review by ${r.author} on ${r.productName}`}><DeleteOutlinedIcon /></IconButton>
              </Tooltip>
            </Stack>
          </Box>
        ))}
      </Stack>
      <Dialog open={Boolean(toDelete)} onClose={() => setToDelete(null)}>
        <DialogTitle>Delete this review?</DialogTitle>
        <DialogContent>
          <DialogContentText>The review by {toDelete?.author} on “{toDelete?.productName}” will be removed for everyone.</DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setToDelete(null)}>Cancel</Button>
          <Button color="error" variant="contained" onClick={confirmDelete}>Delete</Button>
        </DialogActions>
      </Dialog>
    </>
  )
}
