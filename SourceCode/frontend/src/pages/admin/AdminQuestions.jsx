import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { Card, CardContent, Typography, Stack, Alert, Chip, ToggleButtonGroup, ToggleButton, Box } from '@mui/material'
import QuestionAnswerOutlinedIcon from '@mui/icons-material/QuestionAnswerOutlined'
import api from '../../api/axios'
import useApi from '../../utils/useApi'
import { useNotify } from '../../context/SnackbarContext'
import { formatDate, apiError } from '../../utils/format'
import Loading from '../../components/Loading'
import EmptyState from '../../components/EmptyState'
import ReplyBox from './ReplyBox'

export default function AdminQuestions() {
  const notify = useNotify()
  const [filter, setFilter] = useState('unanswered')
  const { data, loading, error, setData } = useApi(`/questions?unanswered=${filter === 'unanswered'}`)

  const answer = async (q, text) => {
    try {
      const { data: updated } = await api.put(`/questions/${q.id}/answer`, { answer: text })
      setData((list) => (filter === 'unanswered' ? list.filter((x) => x.id !== q.id) : list.map((x) => (x.id === q.id ? updated : x))))
      notify('Cevap yayınlandı')
      return true
    } catch (err) {
      notify(apiError(err), 'error')
      return false
    }
  }

  return (
    <>
      <ToggleButtonGroup exclusive size="small" color="primary" value={filter} onChange={(_, v) => v && setFilter(v)} sx={{ mb: 2 }} aria-label="Soru filtresi">
        <ToggleButton value="unanswered">Cevap bekleyenler</ToggleButton>
        <ToggleButton value="all">Tümü</ToggleButton>
      </ToggleButtonGroup>
      {loading ? <Loading /> : error ? <Alert severity="error">{error}</Alert> : data.length === 0 ? (
        <EmptyState icon={<QuestionAnswerOutlinedIcon />} title={filter === 'unanswered' ? 'Cevap bekleyen soru yok 🎉' : 'Henüz soru yok'} />
      ) : (
        <Stack spacing={2}>
          {data.map((q) => (
            <Card key={q.id} variant="outlined" sx={{ boxShadow: 'none' }}>
              <CardContent>
                <Stack direction="row" sx={{ justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }}>
                  <Typography variant="body2" color="text.secondary">
                    <RouterLink to={`/products/${q.productId}`} style={{ color: 'inherit', fontWeight: 600 }}>{q.productName}</RouterLink>
                    {' · '}{q.askedBy} · {formatDate(q.askedAt)}
                  </Typography>
                  <Chip size="small" label={q.answer ? 'Cevaplandı' : 'Bekliyor'} color={q.answer ? 'success' : 'warning'} />
                </Stack>
                <Typography sx={{ fontWeight: 600, mt: 1 }}>{q.question}</Typography>
                {q.answer ? (
                  <Box sx={{ bgcolor: 'secondary.light', p: 1.5, borderRadius: 3, mt: 1 }}>
                    <Typography>{q.answer}</Typography>
                  </Box>
                ) : (
                  <ReplyBox label="Cevabın" onSubmit={(t) => answer(q, t)} />
                )}
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}
    </>
  )
}
