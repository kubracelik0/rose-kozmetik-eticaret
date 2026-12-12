import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { Box, TextField, Button, Typography, Stack, Alert, Chip, Divider, Link } from '@mui/material'
import MailOutlinedIcon from '@mui/icons-material/MailOutlined'
import AccessTimeIcon from '@mui/icons-material/AccessTime'
import PlaceOutlinedIcon from '@mui/icons-material/PlaceOutlined'
import api from '../api/axios'
import useApi from '../utils/useApi'
import { useAuth } from '../context/AuthContext'
import { useNotify } from '../context/SnackbarContext'
import { formatDate, apiError } from '../utils/format'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import Loading from '../components/Loading'
import { palette } from '../theme/theme'

function MyMessages({ messages }) {
  const { data, loading, error } = messages
  if (loading) return <Loading />
  if (error) return <Alert severity="error">{error}</Alert>
  if (data.length === 0) return <Typography color="text.secondary">No messages yet — say hi!</Typography>
  return (
    <Stack spacing={2}>
      {data.map((m) => (
        <Box key={m.id} sx={{ border: 1, borderColor: 'divider', borderRadius: 3, p: 2.5 }}>
          <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 1, gap: 1 }}>
            <Typography sx={{ fontWeight: 600 }}>{m.subject}</Typography>
            <Chip size="small" label={m.reply ? 'Replied' : 'Pending'} color={m.reply ? 'success' : 'default'} variant={m.reply ? 'filled' : 'outlined'} />
          </Stack>
          <Typography sx={{ whiteSpace: 'pre-line' }}>{m.message}</Typography>
          <Typography variant="caption" color="text.secondary">{formatDate(m.sentAt)}</Typography>
          {m.reply && (
            <>
              <Divider sx={{ my: 1.5 }} />
              <Box sx={{ bgcolor: palette.blush, p: 2, borderRadius: 2 }}>
                <Typography variant="overline">Rosé Beauty replied</Typography>
                <Typography sx={{ whiteSpace: 'pre-line' }}>{m.reply}</Typography>
                <Typography variant="caption" color="text.secondary">{formatDate(m.repliedAt)}</Typography>
              </Box>
            </>
          )}
        </Box>
      ))}
    </Stack>
  )
}

const INFO = [
  { icon: <MailOutlinedIcon />, title: 'Email', text: 'hello@rosebeauty.com' },
  { icon: <AccessTimeIcon />, title: 'Hours', text: 'Mon–Fri, 9:00–18:00' },
  { icon: <PlaceOutlinedIcon />, title: 'Studio', text: 'Istanbul, Türkiye' },
]

export default function Contact() {
  const { user } = useAuth()
  const notify = useNotify()
  const messages = useApi('/messages/my', { skip: !user })
  const [form, setForm] = useState({ subject: '', message: '' })
  const [touched, setTouched] = useState({})
  const [sending, setSending] = useState(false)

  const errors = {
    subject: form.subject.trim().length < 3 ? 'Subject must be at least 3 characters' : '',
    message: form.message.trim().length < 10 ? 'Message must be at least 10 characters' : '',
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
      notify('Message sent — we’ll get back to you soon')
    } catch (err) {
      notify(apiError(err), 'error')
    } finally {
      setSending(false)
    }
  }

  return (
    <Page>
      <PageHeader title="Get in touch" crumbs={[{ label: 'Contact' }]} subtitle="Questions, ideas or feedback — we read every message." />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, gap: 2, mb: 5 }}>
        {INFO.map((i) => (
          <Stack key={i.title} direction="row" spacing={2} sx={{ p: 2.5, borderRadius: 3, bgcolor: palette.blush, alignItems: 'center' }}>
            {i.icon}
            <Box><Typography variant="overline" sx={{ display: 'block' }}>{i.title}</Typography><Typography>{i.text}</Typography></Box>
          </Stack>
        ))}
      </Box>
      <Box sx={{ display: 'grid', gap: { xs: 5, md: 8 }, gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, alignItems: 'start' }}>
        <Box component="form" onSubmit={submit} noValidate>
          <Typography variant="h5" sx={{ mb: 2 }}>Send a message</Typography>
          {!user ? (
            <Alert severity="info" sx={{ bgcolor: palette.blush }}>
              Please <Link component={RouterLink} to="/login" state={{ from: '/contact' }}>sign in</Link> to send us a message.
            </Alert>
          ) : (
            <Stack spacing={2}>
              <TextField label="Subject" required value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                onBlur={() => setTouched({ ...touched, subject: true })}
                error={touched.subject && !!errors.subject} helperText={touched.subject && errors.subject}
                slotProps={{ htmlInput: { maxLength: 200 } }} />
              <TextField label="Your message" required multiline minRows={6} value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                onBlur={() => setTouched({ ...touched, message: true })}
                error={touched.message && !!errors.message}
                helperText={(touched.message && errors.message) || `${form.message.length}/3000`}
                slotProps={{ htmlInput: { maxLength: 3000 } }} />
              <Button type="submit" variant="contained" size="large" loading={sending} sx={{ alignSelf: 'flex-start' }}>Send message</Button>
            </Stack>
          )}
        </Box>
        <Box>
          <Typography variant="h5" sx={{ mb: 2 }}>Your messages</Typography>
          {user ? <MyMessages messages={messages} /> : (
            <Typography color="text.secondary">Sign in to see your messages and our replies.</Typography>
          )}
        </Box>
      </Box>
    </Page>
  )
}
