import { Link as RouterLink } from 'react-router-dom'
import { Box, Typography, Chip, Stack, Alert, Button, Stepper, Step, StepLabel, Divider } from '@mui/material'
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined'
import useApi from '../utils/useApi'
import { formatDate, formatPrice, ORDER_STATUS } from '../utils/format'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import Loading from '../components/Loading'
import EmptyState from '../components/EmptyState'
import Reveal from '../components/Reveal'
import { palette } from '../theme/theme'

const STEPS = ['Preparing', 'Shipped', 'Delivered']

function OrderCard({ order }) {
  const status = ORDER_STATUS[order.status] || { label: order.status, color: 'default', step: 0 }
  const count = order.items.reduce((s, i) => s + i.quantity, 0)
  return (
    <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 4, overflow: 'hidden' }}>
      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={{ xs: 1, sm: 4 }}
        sx={{ px: 3, py: 2, bgcolor: palette.gray, alignItems: { sm: 'center' } }}>
        <Box><Typography variant="overline" color="text.secondary">Order</Typography><Typography sx={{ fontWeight: 700 }}>#{order.id}</Typography></Box>
        <Box><Typography variant="overline" color="text.secondary">Placed</Typography><Typography>{formatDate(order.orderDate)}</Typography></Box>
        <Box><Typography variant="overline" color="text.secondary">Total</Typography><Typography sx={{ fontWeight: 600 }}>{formatPrice(order.total)}</Typography></Box>
        <Box sx={{ flexGrow: 1 }} />
        <Chip label={status.label} color={status.color} size="small" variant={status.step === -1 ? 'outlined' : 'filled'} sx={{ alignSelf: { xs: 'flex-start', sm: 'center' } }} />
      </Stack>
      <Box sx={{ px: 3, py: 2.5 }}>
        {status.step >= 0 ? (
          <Stepper activeStep={status.step === 2 ? 3 : status.step} alternativeLabel sx={{ mb: 3,
            '& .MuiStepIcon-root.Mui-active, & .MuiStepIcon-root.Mui-completed': { color: 'var(--accent-ink)' } }}>
            {STEPS.map((s) => <Step key={s}><StepLabel>{s}</StepLabel></Step>)}
          </Stepper>
        ) : (
          <Alert severity="info" sx={{ mb: 2 }}>This order was cancelled.</Alert>
        )}
        <Stack divider={<Divider />}>
          {order.items.map((i, k) => (
            <Stack key={k} direction="row" sx={{ py: 1.25, justifyContent: 'space-between', gap: 2 }}>
              <Typography>
                {i.productId
                  ? <Box component={RouterLink} to={`/products/${i.productId}`} sx={{ color: 'inherit' }}>{i.productName}</Box>
                  : i.productName}
                <Typography component="span" color="text.secondary"> × {i.quantity}</Typography>
              </Typography>
              <Typography sx={{ fontWeight: 500 }}>{formatPrice(i.lineTotal)}</Typography>
            </Stack>
          ))}
        </Stack>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1.5 }}>
          {count} {count === 1 ? 'item' : 'items'}{order.shippingAddress ? ` · Ships to: ${order.shippingAddress}` : ''}
        </Typography>
      </Box>
    </Box>
  )
}

export default function OrderHistory() {
  const { data, loading, error, reload } = useApi('/orders/my')
  return (
    <Page maxWidth="md">
      <PageHeader title="My orders" crumbs={[{ label: 'My orders' }]} subtitle="Track your orders and see what you’ve bought before." />
      {loading ? <Loading /> : error ? (
        <Alert severity="error" action={<Button onClick={reload}>Retry</Button>}>{error}</Alert>
      ) : data.length === 0 ? (
        <EmptyState icon={<ReceiptLongOutlinedIcon />} title="No orders yet" text="When you place an order, it’ll show up here."
          action={<Button variant="contained" component={RouterLink} to="/products">Start shopping</Button>} />
      ) : (
        <Stack spacing={3}>
          {data.map((o) => <Reveal key={o.id}><OrderCard order={o} /></Reveal>)}
        </Stack>
      )}
    </Page>
  )
}
