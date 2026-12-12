import { Card, CardContent, Typography, Stack, Alert, Chip, Box } from '@mui/material'
import MailOutlinedIcon from '@mui/icons-material/MailOutlined'
import api from '../../api/axios'
import useApi from '../../utils/useApi'
import { useNotify } from '../../context/SnackbarContext'
import { formatDate, apiError } from '../../utils/format'
import Loading from '../../components/Loading'
import EmptyState from '../../components/EmptyState'
import ReplyBox from './ReplyBox'

export default function AdminMessages() {
  const notify = useNotify()
  const { data, loading, error, setData } = useApi('/messages')

  const reply = async (m, text) => {
    try {
      const { data: updated } = await api.put(`/messages/${m.id}/reply`, { reply: text })
      setData((list) => list.map((x) => (x.id === m.id ? updated : x)))
      notify('Cevap gönderildi')
      return true
    } catch (err) {
      notify(apiError(err), 'error')
      return false
    }
  }

  if (loading) return <Loading />
  if (error) return <Alert severity="error">{error}</Alert>
  if (data.length === 0) return <EmptyState icon={<MailOutlinedIcon />} title="Henüz mesaj yok" />

  const waiting = data.filter((m) => !m.reply).length
  return (
    <>
      <Typography color="text.secondary" sx={{ mb: 2 }}>{data.length} mesaj · {waiting} cevap bekliyor</Typography>
      <Stack spacing={2}>
        {data.map((m) => (
          <Card key={m.id} variant="outlined" sx={{ boxShadow: 'none', borderColor: m.reply ? undefined : 'primary.light' }}>
            <CardContent>
              <Stack direction="row" sx={{ justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }}>
                <Typography variant="body2" color="text.secondary">
                  <b>{m.senderName}</b> {m.senderEmail && `<${m.senderEmail}>`} · {formatDate(m.sentAt)}
                </Typography>
                <Chip size="small" label={m.reply ? 'Cevaplandı' : 'Bekliyor'} color={m.reply ? 'success' : 'warning'} />
              </Stack>
              <Typography sx={{ fontWeight: 600, mt: 1 }}>{m.subject}</Typography>
              <Typography sx={{ whiteSpace: 'pre-line' }}>{m.message}</Typography>
              {m.reply ? (
                <Box sx={{ bgcolor: 'secondary.light', p: 1.5, borderRadius: 3, mt: 1 }}>
                  <Typography variant="body2" color="primary.dark" sx={{ fontWeight: 600 }}>Cevabın · {formatDate(m.repliedAt)}</Typography>
                  <Typography sx={{ whiteSpace: 'pre-line' }}>{m.reply}</Typography>
                </Box>
              ) : (
                <ReplyBox label="Cevabın" onSubmit={(t) => reply(m, t)} />
              )}
            </CardContent>
          </Card>
        ))}
      </Stack>
    </>
  )
}
