import { Typography, Stack, Alert, Chip, Box } from '@mui/material'
import MailOutlinedIcon from '@mui/icons-material/MailOutlined'
import api from '../../api/axios'
import useApi from '../../utils/useApi'
import { useNotify } from '../../context/SnackbarContext'
import { formatDate, apiError } from '../../utils/format'
import Loading from '../../components/Loading'
import EmptyState from '../../components/EmptyState'
import ReplyBox from './ReplyBox'
import { palette } from '../../theme/theme'

export default function AdminMessages({ onChange }) {
  const notify = useNotify()
  const { data, loading, error, setData } = useApi('/messages')

  const reply = async (m, text) => {
    try {
      const { data: updated } = await api.put(`/messages/${m.id}/reply`, { reply: text })
      setData((list) => list.map((x) => (x.id === m.id ? updated : x)))
      notify('Reply sent')
      onChange?.()
      return true
    } catch (err) {
      notify(apiError(err), 'error')
      return false
    }
  }

  if (loading) return <Loading />
  if (error) return <Alert severity="error">{error}</Alert>
  if (data.length === 0) return <EmptyState icon={<MailOutlinedIcon />} title="No messages yet" />

  const waiting = data.filter((m) => !m.reply).length
  return (
    <>
      <Typography color="text.secondary" sx={{ mb: 2 }}>{data.length} {data.length === 1 ? "message" : "messages"} · {waiting} waiting for a reply</Typography>
      <Stack spacing={2}>
        {data.map((m) => (
          <Box key={m.id} sx={{ border: 1, borderColor: m.reply ? 'divider' : palette.rose, borderRadius: 3, p: 2.5 }}>
            <Stack direction="row" sx={{ justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }}>
              <Typography variant="body2" color="text.secondary">
                <b>{m.senderName}</b> {m.senderEmail && `<${m.senderEmail}>`} · {formatDate(m.sentAt)}
              </Typography>
              <Chip size="small" label={m.reply ? 'Replied' : 'Waiting'} color={m.reply ? 'success' : 'default'} variant={m.reply ? 'filled' : 'outlined'} />
            </Stack>
            <Typography sx={{ fontWeight: 600, mt: 1 }}>{m.subject}</Typography>
            <Typography sx={{ whiteSpace: 'pre-line' }}>{m.message}</Typography>
            {m.reply ? (
              <Box sx={{ bgcolor: palette.blush, p: 1.5, borderRadius: 2, mt: 1.5 }}>
                <Typography variant="overline">Your reply · {formatDate(m.repliedAt)}</Typography>
                <Typography sx={{ whiteSpace: 'pre-line' }}>{m.reply}</Typography>
              </Box>
            ) : (
              <ReplyBox label="Your reply" onSubmit={(t) => reply(m, t)} />
            )}
          </Box>
        ))}
      </Stack>
    </>
  )
}
