import { useState } from 'react'
import { Stack, TextField, Button } from '@mui/material'
import SendIcon from '@mui/icons-material/Send'

// Admin cevap kutusu (soru ve mesajlar için ortak)
export default function ReplyBox({ label, onSubmit }) {
  const [text, setText] = useState('')
  const [sending, setSending] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    if (text.trim().length < 2) return
    setSending(true)
    const ok = await onSubmit(text.trim())
    setSending(false)
    if (ok) setText('')
  }
  return (
    <Stack component="form" onSubmit={submit} direction={{ xs: 'column', sm: 'row' }} spacing={1} sx={{ mt: 1.5 }}>
      <TextField size="small" label={label} value={text} onChange={(e) => setText(e.target.value)} fullWidth multiline maxRows={4} />
      <Button type="submit" variant="contained" endIcon={<SendIcon />} disabled={text.trim().length < 2} loading={sending} sx={{ flexShrink: 0 }}>
        Cevapla
      </Button>
    </Stack>
  )
}
