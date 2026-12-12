import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { Box, Paper, TextField, Button, Typography, Stack, Alert, Card, CardContent, Chip, Divider } from '@mui/material'
import SendIcon from '@mui/icons-material/Send'
import MailOutlinedIcon from '@mui/icons-material/MailOutlined'
import api from '../api/axios'
import useApi from '../utils/useApi'
import { useAuth } from '../context/AuthContext'
import { useNotify } from '../context/SnackbarContext'
import { formatDate, apiError } from '../utils/format'
import PageHeader from '../components/PageHeader'
import Loading from '../components/Loading'
import EmptyState from '../components/EmptyState'

function MyMessages({ messages }) {
  const { data, loading, error } = messages
  if (loading) return <Loading />
  if (error) return <Alert severity="error">{error}</Alert>
  if (data.length === 0) return <EmptyState icon={<MailOutlinedIcon />} title="Henüz mesajın yok" text="Bize ilk mesajını gönder." />
  return (
    <Stack spacing={2}>
      {data.map((m) => (
        <Card key={m.id} variant="outlined" sx={{ boxShadow: 'none' }}>
          <CardContent>
            <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 1, gap: 1 }}>
              <Typography sx={{ fontWeight: 600 }}>{m.subject}</Typography>
              <Chip size="small" label={m.reply ? 'Cevaplandı' : 'Bekliyor'} color={m.reply ? 'success' : 'warning'} />
            </Stack>
            <Typography sx={{ whiteSpace: 'pre-line' }}>{m.message}</Typography>
            <Typography variant="caption" color="text.secondary">{formatDate(m.sentAt)}</Typography>
            {m.reply && (
              <>
                <Divider sx={{ my: 1.5 }} />
                <Box sx={{ bgcolor: 'secondary.light', p: 1.5, borderRadius: 3 }}>
                  <Typography variant="body2" sx={{ fontWeight: 600 }} color="primary.dark">Rosé Beauty cevabı:</Typography>
                  <Typography sx={{ whiteSpace: 'pre-line' }}>{m.reply}</Typography>
                  <Typography variant="caption" color="text.secondary">{formatDate(m.repliedAt)}</Typography>
                </Box>
              </>
            )}
          </CardContent>
        </Card>
      ))}
    </Stack>
  )
}

export default function Contact() {
  const { user } = useAuth()
  const notify = useNotify()
  const messages = useApi('/messages/my', { skip: !user })
  const [form, setForm] = useState({ subject: '', message: '' })
  const [touched, setTouched] = useState({})
  const [sending, setSending] = useState(false)

  const errors = {
    subject: form.subject.trim().length < 3 ? 'Konu en az 3 karakter olmalı' : '',
    message: form.message.trim().length < 10 ? 'Mesaj en az 10 karakter olmalı' : '',
  }
  const valid = !errors.subject && !errors.message

  const submit = async (e) => {
    e.preventDefault()
    setTouched({ subject: true, message: true })
    if (!valid) return
    setSending(true)
    try {
      const { data } = await api.post('/messages', { subject: form.subject.trim(), message: form.message.trim() })
      messages.setData((list) => [data, ...(list || [])])
      setForm({ subject: '', message: '' })
      setTouched({})
      notify('Mesajın gönderildi, teşekkürler 💌')
    } catch (err) {
      notify(apiError(err), 'error')
    } finally {
      setSending(false)
    }
  }

  return (
    <>
      <PageHeader title="İletişim" crumbs={[{ label: 'İletişim' }]} subtitle="Soruların, önerilerin ya da şikayetlerin için bize yaz" />
      <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, alignItems: 'start' }}>
        <Paper component="form" onSubmit={submit} noValidate sx={{ p: 3, borderRadius: 5 }}>
          <Typography variant="h6" color="primary.dark" gutterBottom>Mesaj Gönder</Typography>
          {!user ? (
            <Alert severity="info">Mesaj göndermek için <RouterLink to="/login" state={{ from: '/contact' }}>giriş yap</RouterLink>.</Alert>
          ) : (
            <Stack spacing={2}>
              <TextField label="Konu" required value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                onBlur={() => setTouched({ ...touched, subject: true })}
                error={touched.subject && !!errors.subject} helperText={touched.subject && errors.subject}
                slotProps={{ htmlInput: { maxLength: 200 } }} />
              <TextField label="Mesajın" required multiline minRows={5} value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                onBlur={() => setTouched({ ...touched, message: true })}
                error={touched.message && !!errors.message}
                helperText={(touched.message && errors.message) || `${form.message.length}/3000`}
                slotProps={{ htmlInput: { maxLength: 3000 } }} />
              <Button type="submit" variant="contained" size="large" endIcon={<SendIcon />} loading={sending}>Gönder</Button>
            </Stack>
          )}
        </Paper>
        <Box>
          <Typography variant="h6" color="primary.dark" gutterBottom>Mesajlarım</Typography>
          {user ? <MyMessages messages={messages} /> : (
            <Typography color="text.secondary">Gönderdiğin mesajları ve cevaplarımızı görmek için giriş yap.</Typography>
          )}
        </Box>
      </Box>
    </>
  )
}
