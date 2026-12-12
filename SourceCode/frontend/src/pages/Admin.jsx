import { useState } from 'react'
import { Tabs, Tab, Paper, Box, Typography } from '@mui/material'
import AddCircleOutlinedIcon from '@mui/icons-material/AddCircleOutlined'
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined'
import ChatBubbleOutlinedIcon from '@mui/icons-material/ChatBubbleOutlined'
import PageTitle from '../components/PageTitle'

// TODO: her sekmenin içeriğini arka uca bağla
export default function Admin() {
  const [tab, setTab] = useState(0)
  const panels = [
    'Yeni ürün ekleme formu burada olacak.',
    'Ürün stok takibi burada olacak.',
    'Müşteri soruları ve mesajlar burada olacak.',
  ]
  return (
    <>
      <PageTitle subtitle="Mağaza yönetimi">Admin Paneli</PageTitle>
      <Paper sx={{ borderRadius: 4 }}>
        <Tabs value={tab} onChange={(_, v) => setTab(v)} variant="fullWidth">
          <Tab icon={<AddCircleOutlinedIcon />} iconPosition="start" label="Ürün Ekle" />
          <Tab icon={<Inventory2OutlinedIcon />} iconPosition="start" label="Stok" />
          <Tab icon={<ChatBubbleOutlinedIcon />} iconPosition="start" label="Mesajlar" />
        </Tabs>
        <Box sx={{ p: 4 }}>
          <Typography color="text.secondary">{panels[tab]}</Typography>
        </Box>
      </Paper>
    </>
  )
}
