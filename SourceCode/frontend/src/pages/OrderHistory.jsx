import { Link as RouterLink } from 'react-router-dom'
import {
  Accordion, AccordionSummary, AccordionDetails, Typography, Box, Chip, Stack, Alert, Button, Table, TableBody,
  TableCell, TableHead, TableRow, TableContainer,
} from '@mui/material'
import ExpandMoreIcon from '@mui/icons-material/ExpandMore'
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined'
import useApi from '../utils/useApi'
import { formatDate, formatPrice, ORDER_STATUS } from '../utils/format'
import PageHeader from '../components/PageHeader'
import Loading from '../components/Loading'
import EmptyState from '../components/EmptyState'

export default function OrderHistory() {
  const { data, loading, error, reload } = useApi('/orders/my')

  return (
    <>
      <PageHeader title="Siparişlerim" crumbs={[{ label: 'Siparişlerim' }]} subtitle="Geçmiş siparişlerin ve durumları" />
      {loading ? <Loading /> : error ? (
        <Alert severity="error" action={<Button onClick={reload}>Tekrar dene</Button>}>{error}</Alert>
      ) : data.length === 0 ? (
        <EmptyState icon={<ReceiptLongOutlinedIcon />} title="Henüz siparişin yok" text="İlk siparişini vermeye ne dersin?"
          action={<Button variant="contained" component={RouterLink} to="/products">Alışverişe Başla</Button>} />
      ) : (
        <Box>
          {data.map((o, idx) => {
            const status = ORDER_STATUS[o.status] || { label: o.status, color: 'default' }
            const count = o.items.reduce((s, i) => s + i.quantity, 0)
            return (
              <Accordion key={o.id} defaultExpanded={idx === 0} disableGutters
                sx={{ mb: 2, borderRadius: '16px !important', '&:before': { display: 'none' }, boxShadow: '0 6px 18px rgba(233,30,140,.08)' }}>
                <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls={`siparis-${o.id}`} id={`siparis-${o.id}-baslik`}>
                  <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 0.5, sm: 3 }} sx={{ alignItems: { sm: 'center' }, width: '100%', pr: 2 }}>
                    <Typography sx={{ fontWeight: 600, minWidth: 110 }}>Sipariş #{o.id}</Typography>
                    <Typography color="text.secondary" sx={{ minWidth: 170 }}>{formatDate(o.orderDate)}</Typography>
                    <Typography color="text.secondary" sx={{ flexGrow: 1 }}>{count} ürün</Typography>
                    <Typography sx={{ fontWeight: 600 }} color="primary.main">{formatPrice(o.total)}</Typography>
                    <Chip label={status.label} color={status.color} size="small" sx={{ alignSelf: { xs: 'flex-start', sm: 'center' } }} />
                  </Stack>
                </AccordionSummary>
                <AccordionDetails id={`siparis-${o.id}`}>
                  <TableContainer>
                    <Table size="small" aria-label={`Sipariş #${o.id} ürünleri`}>
                      <TableHead>
                        <TableRow>
                          <TableCell>Ürün</TableCell>
                          <TableCell align="right">Birim Fiyat</TableCell>
                          <TableCell align="right">Adet</TableCell>
                          <TableCell align="right">Tutar</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {o.items.map((i, k) => (
                          <TableRow key={k}>
                            <TableCell>
                              {i.productId ? <RouterLink to={`/products/${i.productId}`} style={{ color: 'inherit' }}>{i.productName}</RouterLink> : i.productName}
                            </TableCell>
                            <TableCell align="right">{formatPrice(i.unitPrice)}</TableCell>
                            <TableCell align="right">{i.quantity}</TableCell>
                            <TableCell align="right">{formatPrice(i.lineTotal)}</TableCell>
                          </TableRow>
                        ))}
                        <TableRow>
                          <TableCell colSpan={3} align="right" sx={{ fontWeight: 600, borderBottom: 0 }}>Toplam</TableCell>
                          <TableCell align="right" sx={{ fontWeight: 700, color: 'primary.main', borderBottom: 0 }}>{formatPrice(o.total)}</TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>
                  </TableContainer>
                  {o.shippingAddress && (
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>Teslimat adresi: {o.shippingAddress}</Typography>
                  )}
                </AccordionDetails>
              </Accordion>
            )
          })}
        </Box>
      )}
    </>
  )
}
