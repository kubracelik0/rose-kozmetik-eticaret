import { useState } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { Typography, Stack, Alert, Chip, ToggleButtonGroup, ToggleButton, Box } from '@mui/material'
import QuestionAnswerOutlinedIcon from '@mui/icons-material/QuestionAnswerOutlined'
import api from '../../api/axios'
import useApi from '../../utils/useApi'
import { useNotify } from '../../context/SnackbarContext'
import { formatDate, apiError } from '../../utils/format'
import Loading from '../../components/Loading'
import EmptyState from '../../components/EmptyState'
import ReplyBox from './ReplyBox'
import { palette } from '../../theme/theme'

export default function AdminQuestions({ onChange }) {
  const notify = useNotify()
  const [filter, setFilter] = useState('unanswered')
  const { data, loading, error, setData } = useApi(`/questions?unanswered=${filter === 'unanswered'}`)

  const answer = async (q, text) => {
    try {
      const { data: updated } = await api.put(`/questions/${q.id}/answer`, { answer: text })
      setData((list) => (filter === 'unanswered' ? list.filter((x) => x.id !== q.id) : list.map((x) => (x.id === q.id ? updated : x))))
      notify('Answer published')
      onChange?.()
      return true
    } catch (err) {
      notify(apiError(err), 'error')
      return false
    }
  }

  return (
    <>
      <ToggleButtonGroup exclusive size="small" value={filter} onChange={(_, v) => v && setFilter(v)} sx={{ mb: 3 }} aria-label="Question filter">
        <ToggleButton value="unanswered" sx={{ px: 2 }}>Waiting for answer</ToggleButton>
        <ToggleButton value="all" sx={{ px: 2 }}>All questions</ToggleButton>
      </ToggleButtonGroup>
      {loading ? <Loading /> : error ? <Alert severity="error">{error}</Alert> : data.length === 0 ? (
        <EmptyState icon={<QuestionAnswerOutlinedIcon />} title={filter === 'unanswered' ? 'All caught up!' : 'No questions yet'}
          text={filter === 'unanswered' ? 'Every question has an answer.' : undefined} />
      ) : (
        <Stack spacing={2}>
          {data.map((q) => (
            <Box key={q.id} sx={{ border: 1, borderColor: q.answer ? 'divider' : palette.rose, borderRadius: 3, p: 2.5 }}>
              <Stack direction="row" sx={{ justifyContent: 'space-between', gap: 1, flexWrap: 'wrap' }}>
                <Typography variant="body2" color="text.secondary">
                  <Box component={RouterLink} to={`/products/${q.productId}`} sx={{ color: 'text.primary', fontWeight: 600 }}>{q.productName}</Box>
                  {' · '}{q.askedBy} · {formatDate(q.askedAt)}
                </Typography>
                <Chip size="small" label={q.answer ? 'Answered' : 'Waiting'} color={q.answer ? 'success' : 'default'} variant={q.answer ? 'filled' : 'outlined'} />
              </Stack>
              <Typography sx={{ fontWeight: 600, mt: 1 }}>{q.question}</Typography>
              {q.answer ? (
                <Box sx={{ bgcolor: palette.blush, p: 1.5, borderRadius: 2, mt: 1.5 }}><Typography>{q.answer}</Typography></Box>
              ) : (
                <ReplyBox label="Your answer" onSubmit={(t) => answer(q, t)} />
              )}
            </Box>
          ))}
        </Stack>
      )}
    </>
  )
}
