import { useState } from 'react'
import { Box, Typography, Stack, List, ListItemButton, ListItemIcon, ListItemText, Chip, Tabs, Tab, Alert, Button, Divider } from '@mui/material'
import DashboardOutlinedIcon from '@mui/icons-material/DashboardOutlined'
import AddCircleOutlinedIcon from '@mui/icons-material/AddCircleOutlined'
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined'
import QuestionAnswerOutlinedIcon from '@mui/icons-material/QuestionAnswerOutlined'
import MailOutlinedIcon from '@mui/icons-material/MailOutlined'
import StarOutlineIcon from '@mui/icons-material/StarBorder'
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined'
import useApi from '../utils/useApi'
import { useAuth } from '../context/AuthContext'
import { formatPrice, formatDate, LOW_STOCK, ORDER_STATUS } from '../utils/format'
import Loading from '../components/Loading'
import AddProduct from './admin/AddProduct'
import StockTable from './admin/StockTable'
import AdminQuestions from './admin/AdminQuestions'
import AdminMessages from './admin/AdminMessages'
import AdminReviews from './admin/AdminReviews'
import AdminOrders from './admin/AdminOrders'
import { palette } from '../theme/theme'

function StatCard({ label, value, hint, tone = palette.gray, onClick }) {
  return (
    <Box onClick={onClick} role={onClick ? 'button' : undefined} tabIndex={onClick ? 0 : undefined}
      onKeyDown={(e) => onClick && e.key === 'Enter' && onClick()}
      sx={{ p: 2.5, borderRadius: 3, bgcolor: tone, cursor: onClick ? 'pointer' : 'default',
        transition: 'transform .2s, box-shadow .2s', '&:hover': onClick ? { transform: 'translateY(-2px)', boxShadow: '0 8px 24px rgba(0,0,0,.06)' } : undefined }}>
      <Typography variant="overline" color="text.secondary">{label}</Typography>
      <Typography sx={{ fontSize: { xs: '1.6rem', md: '2rem' }, fontWeight: 700, letterSpacing: '-0.03em', lineHeight: 1.2 }}>{value}</Typography>
      {hint && <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{hint}</Typography>}
    </Box>
  )
}

function Overview({ stats, go }) {
  const { products, orders, questions, messages } = stats
  if ([products, orders, questions, messages].some((s) => s.loading)) return <Loading />
  const failed = [products, orders, questions, messages].find((s) => s.error)
  if (failed) return <Alert severity="error">{failed.error}</Alert>

  const low = products.data.filter((p) => p.stock <= LOW_STOCK)
  const activeOrders = orders.data.filter((o) => o.status !== 'CANCELLED')
  const revenue = activeOrders.reduce((s, o) => s + Number(o.total), 0)
  const openMessages = messages.data.filter((m) => !m.reply).length

  return (
    <Stack spacing={4}>
      <Box sx={{ display: 'grid', gap: 2, gridTemplateColumns: { xs: '1fr 1fr', lg: 'repeat(3, 1fr)' } }}>
        <StatCard label="Revenue" value={formatPrice(revenue)} hint={`${activeOrders.length} ${activeOrders.length === 1 ? "order" : "orders"} (excl. cancelled)`} tone={palette.pink} />
        <StatCard label="Orders" value={orders.data.length} hint={`${orders.data.filter((o) => o.status === 'PREPARING').length} preparing`} onClick={() => go('orders')} />
        <StatCard label="Products" value={products.data.length} hint="in the catalogue" onClick={() => go('stock')} />
        <StatCard label="Low stock" value={low.length} hint={`${LOW_STOCK} or fewer left`} tone={low.length ? palette.blush : palette.gray} onClick={() => go('stock')} />
        <StatCard label="Open questions" value={questions.data.length} hint="waiting for an answer" onClick={() => go('questions')} />
        <StatCard label="Unanswered messages" value={openMessages} hint={`${messages.data.length} total`} onClick={() => go('messages')} />
      </Box>

      <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr', lg: '1.4fr 1fr' } }}>
        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 3, p: 2.5 }}>
          <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography variant="h6">Recent orders</Typography>
            <Button size="small" onClick={() => go('orders')}>View all</Button>
          </Stack>
          {orders.data.length === 0 ? <Typography color="text.secondary">No orders yet.</Typography> : (
            <Stack divider={<Divider />}>
              {orders.data.slice(0, 5).map((o) => (
                <Stack key={o.id} direction="row" spacing={2} sx={{ py: 1.25, alignItems: 'center' }}>
                  <Typography sx={{ fontWeight: 600, minWidth: 44 }}>#{o.id}</Typography>
                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Typography variant="body2" noWrap>{o.customerEmail || '—'}</Typography>
                    <Typography variant="caption" color="text.secondary">{formatDate(o.orderDate)}</Typography>
                  </Box>
                  <Chip size="small" label={ORDER_STATUS[o.status]?.label || o.status} color={ORDER_STATUS[o.status]?.color} />
                  <Typography sx={{ fontWeight: 600, minWidth: 80, textAlign: 'right' }}>{formatPrice(o.total)}</Typography>
                </Stack>
              ))}
            </Stack>
          )}
        </Box>
        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 3, p: 2.5 }}>
          <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography variant="h6">Running low</Typography>
            <Button size="small" onClick={() => go('stock')}>Manage stock</Button>
          </Stack>
          {low.length === 0 ? <Typography color="text.secondary">All products are well stocked.</Typography> : (
            <Stack divider={<Divider />}>
              {low.map((p) => (
                <Stack key={p.id} direction="row" sx={{ py: 1.25, justifyContent: 'space-between', gap: 2 }}>
                  <Typography variant="body2" noWrap>{p.name}</Typography>
                  <Chip size="small" label={p.stock === 0 ? 'Sold out' : `${p.stock} left`} color={p.stock === 0 ? 'error' : 'warning'} variant="outlined" />
                </Stack>
              ))}
            </Stack>
          )}
        </Box>
      </Box>
    </Stack>
  )
}

const SECTIONS = [
  { key: 'overview', label: 'Overview', icon: <DashboardOutlinedIcon /> },
  { key: 'add', label: 'Add product', icon: <AddCircleOutlinedIcon /> },
  { key: 'stock', label: 'Products & stock', icon: <Inventory2OutlinedIcon /> },
  { key: 'orders', label: 'Orders', icon: <ReceiptLongOutlinedIcon /> },
  { key: 'questions', label: 'Questions', icon: <QuestionAnswerOutlinedIcon /> },
  { key: 'messages', label: 'Messages', icon: <MailOutlinedIcon /> },
  { key: 'reviews', label: 'Reviews', icon: <StarOutlineIcon /> },
]

export default function Admin() {
  const { user } = useAuth()
  const [section, setSection] = useState('overview')
  const stats = {
    products: useApi('/products'),
    orders: useApi('/orders'),
    questions: useApi('/questions?unanswered=true'),
    messages: useApi('/messages'),
  }
  const refresh = () => Object.values(stats).forEach((s) => s.reload())
  const badges = {
    questions: stats.questions.data?.length || 0,
    messages: stats.messages.data?.filter((m) => !m.reply).length || 0,
    stock: stats.products.data?.filter((p) => p.stock <= LOW_STOCK).length || 0,
  }
  const go = (key) => {
    setSection(key)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }
  const current = SECTIONS.find((s) => s.key === section)

  let content
  if (section === 'overview') content = <Overview stats={stats} go={go} />
  if (section === 'add') content = <AddProduct onDone={() => { refresh(); go('stock') }} />
  if (section === 'stock') content = <StockTable onChange={refresh} />
  if (section === 'orders') content = <AdminOrders onChange={refresh} />
  if (section === 'questions') content = <AdminQuestions onChange={refresh} />
  if (section === 'messages') content = <AdminMessages onChange={refresh} />
  if (section === 'reviews') content = <AdminReviews onChange={refresh} />

  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '250px 1fr' }, minHeight: { md: 'calc(100vh - 110px)' } }}>
      <Box component="nav" aria-label="Admin sections"
        sx={{ display: { xs: 'none', md: 'block' }, bgcolor: palette.blush, borderRight: 1, borderColor: 'divider', p: 2.5 }}>
        <Box sx={{ position: 'sticky', top: 96 }}>
          <Typography variant="overline" color="text.secondary" sx={{ px: 1.5 }}>Admin</Typography>
          <List sx={{ mt: 0.5 }}>
            {SECTIONS.map((s) => (
              <ListItemButton key={s.key} selected={section === s.key} onClick={() => go(s.key)}
                sx={{ borderRadius: 999, mb: 0.5, py: 0.9,
                  '&.Mui-selected, &.Mui-selected:hover': { bgcolor: 'var(--fuchsia-fill)', color: '#fff', '& .MuiListItemIcon-root': { color: '#fff' } } }}>
                <ListItemIcon sx={{ minWidth: 36, color: 'inherit' }}>{s.icon}</ListItemIcon>
                <ListItemText primary={s.label} slotProps={{ primary: { sx: { fontWeight: 500, fontSize: 14 } } }} />
                {badges[s.key] > 0 && <Chip size="small" label={badges[s.key]} sx={{ height: 20, bgcolor: 'var(--fuchsia-fill)', color: '#fff', fontWeight: 600 }} />}
              </ListItemButton>
            ))}
          </List>
          <Divider sx={{ my: 2 }} />
          <Typography variant="body2" color="text.secondary" sx={{ px: 1.5 }} noWrap>Signed in as<br /><b>{user?.email}</b></Typography>
        </Box>
      </Box>

      <Box sx={{ minWidth: 0, px: { xs: 2, sm: 3, md: 5 }, py: { xs: 3, md: 5 } }} className="fade-in">
        <Tabs value={section} onChange={(_, v) => go(v)} variant="scrollable" scrollButtons="auto" aria-label="Admin sections"
          sx={{ display: { md: 'none' }, mb: 3, borderBottom: 1, borderColor: 'divider' }}>
          {SECTIONS.map((s) => <Tab key={s.key} value={s.key} label={s.label} />)}
        </Tabs>
        <Typography variant="overline" color="text.secondary">Dashboard</Typography>
        <Typography variant="h3" component="h1" sx={{ mb: { xs: 3, md: 4 }, fontSize: { xs: '2rem', md: '2.5rem' }, color: 'var(--fuchsia)' }}>{current.label}</Typography>
        <Box key={section} className="fade-up">{content}</Box>
      </Box>
    </Box>
  )
}
