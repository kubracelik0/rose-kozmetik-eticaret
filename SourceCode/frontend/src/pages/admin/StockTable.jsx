import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, IconButton, Tooltip, Alert, Chip,
  Stack, FormControlLabel, Switch, Typography, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button,
} from '@mui/material'
import SaveOutlinedIcon from '@mui/icons-material/SaveOutlined'
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined'
import WarningAmberIcon from '@mui/icons-material/WarningAmber'
import api from '../../api/axios'
import useApi from '../../utils/useApi'
import { useNotify } from '../../context/SnackbarContext'
import { formatPrice, apiError, LOW_STOCK } from '../../utils/format'
import Loading from '../../components/Loading'

export default function StockTable() {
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
    if (!Number.isInteger(value) || value < 0) {
      notify('Stok 0 veya daha büyük bir tam sayı olmalı', 'error')
      return
    }
    try {
      const { data: updated } = await api.patch(`/products/${p.id}/stock`, { stock: value })
      setData((list) => list.map((x) => (x.id === p.id ? updated : x)))
      setDrafts((d) => { const next = { ...d }; delete next[p.id]; return next })
      notify(`${p.name} stoğu ${value} olarak güncellendi`)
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
      notify(`${p.name} silindi`, 'info')
    } catch (err) {
      notify(apiError(err), 'error')
    }
  }

  return (
    <>
      <Stack direction={{ xs: 'column', sm: 'row' }} sx={{ justifyContent: 'space-between', alignItems: { sm: 'center' }, mb: 2, gap: 1 }}>
        {lowCount > 0 ? (
          <Alert severity="warning" icon={<WarningAmberIcon />} sx={{ py: 0 }}>{lowCount} üründe stok azaldı ({LOW_STOCK} veya altı)</Alert>
        ) : <Typography color="text.secondary">Tüm stoklar yeterli 👍</Typography>}
        <FormControlLabel control={<Switch checked={onlyLow} onChange={(e) => setOnlyLow(e.target.checked)} />} label="Sadece azalanlar" />
      </Stack>
      <TableContainer>
        <Table size="small" aria-label="Ürün stokları">
          <TableHead>
            <TableRow>
              <TableCell>Ürün</TableCell>
              <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>Kategori</TableCell>
              <TableCell align="right">Fiyat</TableCell>
              <TableCell align="center" sx={{ width: 170 }}>Stok</TableCell>
              <TableCell align="right">İşlem</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {rows.map((p) => {
              const low = p.stock <= LOW_STOCK
              const draft = drafts[p.id]
              const dirty = draft !== undefined && String(draft) !== String(p.stock)
              return (
                <TableRow key={p.id} hover sx={low ? { bgcolor: 'rgba(255, 152, 0, 0.08)' } : undefined}>
                  <TableCell>
                    <RouterLink to={`/products/${p.id}`} style={{ color: 'inherit', fontWeight: 500 }}>{p.name}</RouterLink>
                    {low && <Chip size="small" label={p.stock === 0 ? 'Tükendi' : 'Azaldı'} color={p.stock === 0 ? 'error' : 'warning'} sx={{ ml: 1 }} />}
                  </TableCell>
                  <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>{p.categoryName}</TableCell>
                  <TableCell align="right">{formatPrice(p.price)}</TableCell>
                  <TableCell align="center">
                    <TextField
                      size="small"
                      type="number"
                      value={draft ?? p.stock}
                      onChange={(e) => setDrafts({ ...drafts, [p.id]: e.target.value })}
                      onKeyDown={(e) => e.key === 'Enter' && dirty && save(p)}
                      slotProps={{ htmlInput: { min: 0, step: 1, 'aria-label': `${p.name} stok adedi`, style: { textAlign: 'center' } } }}
                      sx={{ width: 100 }}
                    />
                  </TableCell>
                  <TableCell align="right" sx={{ whiteSpace: 'nowrap' }}>
                    <Tooltip title="Stoğu kaydet">
                      <span>
                        <IconButton color="primary" disabled={!dirty} onClick={() => save(p)} aria-label={`${p.name} stoğunu kaydet`}>
                          <SaveOutlinedIcon />
                        </IconButton>
                      </span>
                    </Tooltip>
                    <Tooltip title="Ürünü sil">
                      <IconButton onClick={() => setToDelete(p)} aria-label={`${p.name} ürününü sil`}><DeleteOutlinedIcon /></IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog open={Boolean(toDelete)} onClose={() => setToDelete(null)}>
        <DialogTitle>Ürün silinsin mi?</DialogTitle>
        <DialogContent>
          <DialogContentText>
            "{toDelete?.name}" kalıcı olarak silinecek. Geçmiş siparişlerde ürün adı ve fiyatı korunur.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setToDelete(null)}>Vazgeç</Button>
          <Button color="error" variant="contained" onClick={confirmDelete}>Sil</Button>
        </DialogActions>
      </Dialog>
    </>
  )
}
