import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, MenuItem, Alert, Typography } from '@mui/material'
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined'
import api from '../../api/axios'
import useApi from '../../utils/useApi'
import { useNotify } from '../../context/SnackbarContext'
import { formatDate, formatPrice, apiError, ORDER_STATUS } from '../../utils/format'
import Loading from '../../components/Loading'
import EmptyState from '../../components/EmptyState'

export default function AdminOrders() {
  const notify = useNotify()
  const { data, loading, error, setData } = useApi('/orders')

  const changeStatus = async (o, status) => {
    try {
      const { data: updated } = await api.patch(`/orders/${o.id}/status`, { status })
      setData((list) => list.map((x) => (x.id === o.id ? updated : x)))
      notify(`Sipariş #${o.id}: ${ORDER_STATUS[status].label}`)
    } catch (err) {
      notify(apiError(err), 'error')
    }
  }

  if (loading) return <Loading />
  if (error) return <Alert severity="error">{error}</Alert>
  if (data.length === 0) return <EmptyState icon={<ReceiptLongOutlinedIcon />} title="Henüz sipariş yok" />

  return (
    <TableContainer>
      <Table size="small" aria-label="Tüm siparişler">
        <TableHead>
          <TableRow>
            <TableCell>No</TableCell>
            <TableCell>Tarih</TableCell>
            <TableCell>Müşteri</TableCell>
            <TableCell>Ürünler</TableCell>
            <TableCell align="right">Toplam</TableCell>
            <TableCell>Durum</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((o) => (
            <TableRow key={o.id} hover>
              <TableCell>#{o.id}</TableCell>
              <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(o.orderDate)}</TableCell>
              <TableCell>{o.customerEmail || '-'}</TableCell>
              <TableCell>
                <Typography variant="body2">{o.items.map((i) => `${i.productName} ×${i.quantity}`).join(', ')}</Typography>
              </TableCell>
              <TableCell align="right" sx={{ fontWeight: 600 }}>{formatPrice(o.total)}</TableCell>
              <TableCell>
                <TextField select size="small" value={o.status} onChange={(e) => changeStatus(o, e.target.value)}
                  slotProps={{ htmlInput: { 'aria-label': `Sipariş #${o.id} durumu` } }} sx={{ minWidth: 150 }}>
                  {Object.entries(ORDER_STATUS).map(([k, v]) => <MenuItem key={k} value={k}>{v.label}</MenuItem>)}
                </TextField>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
