import { Link as RouterLink } from 'react-router-dom'
import { Button } from '@mui/material'
import SentimentDissatisfiedIcon from '@mui/icons-material/SentimentDissatisfied'
import EmptyState from '../components/EmptyState'

export default function NotFound() {
  return (
    <EmptyState icon={<SentimentDissatisfiedIcon />} title="Sayfa bulunamadı (404)" text="Aradığın sayfa taşınmış ya da hiç var olmamış olabilir."
      action={<Button variant="contained" component={RouterLink} to="/">Ana Sayfaya Dön</Button>} />
  )
}
