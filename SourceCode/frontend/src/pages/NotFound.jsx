import { Link as RouterLink } from 'react-router-dom'
import { Button, Stack } from '@mui/material'
import Page from '../components/Page'
import EmptyState from '../components/EmptyState'

export default function NotFound() {
  return (
    <Page>
      <EmptyState title="404 — page not found" text="The page you’re looking for has moved or never existed."
        action={(
          <Stack direction="row" spacing={1.5} sx={{ justifyContent: 'center' }}>
            <Button variant="contained" component={RouterLink} to="/">Back home</Button>
            <Button variant="outlined" component={RouterLink} to="/products">Shop all</Button>
          </Stack>
        )} />
    </Page>
  )
}
