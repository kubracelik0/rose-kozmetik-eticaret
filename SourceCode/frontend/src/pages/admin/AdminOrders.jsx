import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, MenuItem, Alert, Typography } from '@mui/material'
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined'
import api from '../../api/axios'
import useApi from '../../utils/useApi'
import { useNotify } from '../../context/SnackbarContext'
import { formatDate, formatPrice, apiError, ORDER_STATUS } from '../../utils/format'
import Loading from '../../components/Loading'
import EmptyState from '../../components/EmptyState'

export default function AdminOrders({ onChange }) {
  const notify = useNotify()
  const { data, loading, error, setData } = useApi('/orders')

  const changeStatus = async (o, status) => {
    try {
      const { data: updated } = await api.patch(`/orders/${o.id}/status`, { status })
      setData((list) => list.map((x) => (x.id === o.id ? updated : x)))
      notify(`Order #${o.id} → ${ORDER_STATUS[status].label}`)
      onChange?.()
    } catch (err) {
      notify(apiError(err), 'error')
    }
  }

  if (loading) return <Loading />
  if (error) return <Alert severity="error">{error}</Alert>
  if (data.length === 0) return <EmptyState icon={<ReceiptLongOutlinedIcon />} title="No orders yet" />

  return (
    <TableContainer sx={{ border: 1, borderColor: 'divider', borderRadius: 3 }}>
      <Table size="small" aria-label="All orders">
        <TableHead>
          <TableRow sx={{ '& th': { fontWeight: 600, color: 'text.secondary', fontSize: 12, textTransform: 'uppercase', letterSpacing: '.06em' } }}>
            <TableCell>Order</TableCell>
            <TableCell>Date</TableCell>
            <TableCell>Customer</TableCell>
            <TableCell>Items</TableCell>
            <TableCell align="right">Total</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((o) => (
            <TableRow key={o.id} hover>
              <TableCell sx={{ fontWeight: 600 }}>#{o.id}</TableCell>
              <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatDate(o.orderDate)}</TableCell>
              <TableCell>{o.customerEmail || '—'}</TableCell>
              <TableCell><Typography variant="body2">{o.items.map((i) => `${i.productName} ×${i.quantity}`).join(', ')}</Typography></TableCell>
              <TableCell align="right" sx={{ fontWeight: 600 }}>{formatPrice(o.total)}</TableCell>
              <TableCell>
                <TextField select size="small" value={o.status} onChange={(e) => changeStatus(o, e.target.value)}
                  slotProps={{ htmlInput: { 'aria-label': `Status of order #${o.id}` } }} sx={{ minWidth: 140 }}>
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
