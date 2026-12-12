import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, IconButton, Tooltip, Alert, Chip, Box,
  Stack, FormControlLabel, Switch, Typography, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button,
} from '@mui/material'
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined'
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined'
import api from '../../api/axios'
import useApi from '../../utils/useApi'
import { useNotify } from '../../context/SnackbarContext'
import { formatPrice, apiError, LOW_STOCK } from '../../utils/format'
import Loading from '../../components/Loading'
import ProductImage from '../../components/ProductImage'
import { palette } from '../../theme/theme'

export default function StockTable({ onChange }) {
  const notify = useNotify()
  const { data, loading, error, setData } = useApi('/products')
  const [drafts, setDrafts] = useState({})
  const [onlyLow, setOnlyLow] = useState(false)
  const [toDelete, setToDelete] = useState(null)

  if (loading) return <Loading />
  if (error) return <Alert severity="error">{error}</Alert>

  const lowCount = data.filter((p) => p.stock <= LOW_STOCK).length
  const rows = (onlyLow ? data.filter((p) => p.stock <= LOW_STOCK) : data).slice().sort((a, b) => a.stock - b.stock)

  const save = async (p) => {
    const value = Number(drafts[p.id])
    if (drafts[p.id] === '' || !Number.isInteger(value) || value < 0) {
      notify('Stock must be a whole number of 0 or more', 'error')
      return
    }
    try {
      const { data: updated } = await api.patch(`/products/${p.id}/stock`, { stock: value })
      setData((list) => list.map((x) => (x.id === p.id ? updated : x)))
      setDrafts((d) => { const next = { ...d }; delete next[p.id]; return next })
      notify(`${p.name}: stock set to ${value}`)
      onChange?.()
    } catch (err) {
      notify(apiError(err), 'error')
    }
  }

  const confirmDelete = async () => {
    const p = toDelete
    setToDelete(null)
    try {
      await api.delete(`/products/${p.id}`)
      setData((list) => list.filter((x) => x.id !== p.id))
      notify(`${p.name} deleted`, 'info')
      onChange?.()
    } catch (err) {
      notify(apiError(err), 'error')
    }
  }

  return (
    <>
      <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ justifyContent: 'space-between', alignItems: { sm: 'center' }, mb: 2, gap: 1 }}>
        {lowCount > 0 ? (
          <Alert severity="warning" sx={{ py: 0, bgcolor: palette.blush, color: 'text.primary' }}>{lowCount} products are running low ({LOW_STOCK} or fewer)</Alert>
        ) : <Typography color="text.secondary">All products are well stocked.</Typography>}
        <FormControlLabel control={<Switch checked={onlyLow} onChange={(e) => setOnlyLow(e.target.checked)} />} label="Low stock only" />
      </Stack>
      <TableContainer sx={{ border: 1, borderColor: 'divider', borderRadius: 3 }}>
        <Table size="small" aria-label="Product stock">
          <TableHead>
            <TableRow sx={{ '& th': { fontWeight: 600, color: 'text.secondary', fontSize: 12, textTransform: 'uppercase', letterSpacing: '.06em' } }}>
              <TableCell>Product</TableCell>
              <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>Category</TableCell>
              <TableCell align="right">Price</TableCell>
              <TableCell align="center" sx={{ width: 140 }}>Stock</TableCell>
              <TableCell align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((p) => {
              const low = p.stock <= LOW_STOCK
              const draft = drafts[p.id]
              const dirty = draft !== undefined && String(draft) !== String(p.stock)
              return (
                <TableRow key={p.id} hover sx={low ? { bgcolor: 'rgba(251,237,234,.6)' } : undefined}>
                  <TableCell>
                    <Stack direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
                      <Box sx={{ width: 40, flexShrink: 0, display: { xs: 'none', sm: 'block' } }}><ProductImage src={p.imageUrl} alt={p.name} label={null} rounded={8} /></Box>
                      <Box>
                        <Box component={RouterLink} to={`/products/${p.id}`} sx={{ color: 'inherit', fontWeight: 500 }}>{p.name}</Box>
                        {low && <Chip size="small" label={p.stock === 0 ? 'Sold out' : 'Low'} color={p.stock === 0 ? 'error' : 'warning'} variant="outlined" sx={{ ml: 1 }} />}
                      </Box>
                    </Stack>
                  </TableCell>
                  <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>{p.categoryName}</TableCell>
                  <TableCell align="right">{formatPrice(p.price)}</TableCell>
                  <TableCell align="center">
                    <TextField size="small" type="number" value={draft ?? p.stock}
                      onChange={(e) => setDrafts({ ...drafts, [p.id]: e.target.value })}
                      onKeyDown={(e) => e.key === 'Enter' && dirty && save(p)}
                      slotProps={{ htmlInput: { min: 0, step: 1, 'aria-label': `Stock for ${p.name}`, style: { textAlign: 'center' } } }}
                      sx={{ width: 90 }} />
                  </TableCell>
                  <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                    <Tooltip title="Save stock">
                      <span>
                        <IconButton color="primary" disabled={!dirty} onClick={() => save(p)} aria-label={`Save stock for ${p.name}`}><SaveOutlinedIcon /></IconButton>
                      </span>
                    </Tooltip>
                    <Tooltip title="Delete product">
                      <IconButton onClick={() => setToDelete(p)} aria-label={`Delete ${p.name}`}><DeleteOutlinedIcon /></IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={Boolean(toDelete)} onClose={() => setToDelete(null)}>
        <DialogTitle>Delete this product?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            “{toDelete?.name}” will be removed from the shop. Past orders keep its name and price.
          </DialogContentText>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2 }}>
          <Button onClick={() => setToDelete(null)}>Cancel</Button>
          <Button color="error" variant="contained" onClick={confirmDelete}>Delete</Button>
        </DialogActions>
      </Dialog>
    </>
  )
}
