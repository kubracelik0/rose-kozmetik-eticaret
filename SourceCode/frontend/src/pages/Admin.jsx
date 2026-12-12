import { useState } from 'react'
import { Tabs, Tab, Paper, Box } from '@mui/material'
import AddCircleOutlinedIcon from '@mui/icons-material/AddCircleOutlined'
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined'
import QuestionAnswerOutlinedIcon from '@mui/icons-material/QuestionAnswerOutlined'
import MailOutlinedIcon from '@mui/icons-material/MailOutlined'
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined'
import PageHeader from '../components/PageHeader'
import AddProduct from './admin/AddProduct'
import StockTable from './admin/StockTable'
import AdminQuestions from './admin/AdminQuestions'
import AdminMessages from './admin/AdminMessages'
import AdminOrders from './admin/AdminOrders'

const TABS = [
  { label: 'Ürün Ekle', icon: <AddCircleOutlinedIcon />, Component: AddProduct },
  { label: 'Stok', icon: <Inventory2OutlinedIcon />, Component: StockTable },
  { label: 'Sorular', icon: <QuestionAnswerOutlinedIcon />, Component: AdminQuestions },
  { label: 'Mesajlar', icon: <MailOutlinedIcon />, Component: AdminMessages },
  { label: 'Siparişler', icon: <ReceiptLongOutlinedIcon />, Component: AdminOrders },
]

export default function Admin() {
  const [tab, setTab] = useState(0)
  const { Component } = TABS[tab]
  return (
    <>
      <PageHeader title="Admin Paneli" subtitle="Mağaza yönetimi" crumbs={[{ label: 'Admin Paneli' }]} />
      <Paper sx={{ borderRadius: 5, overflow: 'hidden' }}>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="scrollable" scrollButtons="auto" aria-label="Admin sekmeleri"
          sx={{ borderBottom: 1, borderColor: 'divider', bgcolor: 'rgba(248,187,208,.18)' }}>
          {TABS.map((t, i) => (
            <Tab key={t.label} icon={t.icon} iconPosition="start" label={t.label} id={`admin-tab-${i}`} aria-controls={`admin-panel-${i}`} />
          ))}
        </Tabs>
        <Box role="tabpanel" id={`admin-panel-${tab}`} aria-labelledby={`admin-tab-${tab}`} sx={{ p: { xs: 2, md: 4 } }}>
          <Component onDone={() => setTab(1)} />
        </Box>
      </Paper>
    </>
  )
}
