import { useState } from 'react'
import { Box, ButtonBase, Typography } from '@mui/material'
import { ACCENTS, applyAccent } from '../theme/accent'

// TEMPORARY preview: lets you compare accent colours. Remove once a colour is chosen.
export default function AccentSwitcher() {
  const [current, setCurrent] = useState(() => document.documentElement.dataset.accent || 'none')
  const pick = (name) => setCurrent(applyAccent(name))
  return (
    <Box role="group" aria-label="Accent colour preview (temporary)"
      sx={{ position: 'fixed', left: 16, bottom: 16, zIndex: 1400, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 0.5, p: 0.5, pl: 1.5, maxWidth: 'calc(100vw - 32px)',
        bgcolor: 'rgba(255,255,255,.92)', backdropFilter: 'blur(8px)', border: '1px solid #E8E4E2', borderRadius: 4, boxShadow: '0 6px 24px rgba(0,0,0,.08)' }}>
      <Typography sx={{ fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', mr: 0.5, color: 'text.secondary' }}>
        Accent <Box component="span" sx={{ fontWeight: 500, textTransform: 'none', letterSpacing: 0 }}>(preview)</Box>
      </Typography>
      {Object.entries(ACCENTS).map(([key, a], i, all) => [
        a.group && all[i - 1]?.[1].group !== a.group && (
          <Typography key={a.group} sx={{ flexBasis: '100%', fontSize: 11, fontWeight: 700, letterSpacing: '.08em', textTransform: 'uppercase', color: 'text.secondary', mt: 0.5 }}>{a.group}</Typography>
        ),
        <ButtonBase key={key} onClick={() => pick(key)} aria-pressed={current === key}
          sx={{ display: 'flex', alignItems: 'center', gap: 0.75, px: 1.25, py: 0.6, borderRadius: 999, fontSize: 13, fontWeight: 600,
            bgcolor: current === key ? '#1A1A1A' : 'transparent', color: current === key ? '#fff' : 'text.primary', transition: 'background .2s' }}>
          <Box sx={{ width: 14, height: 14, borderRadius: '50%', bgcolor: a.swatch, border: '1px solid rgba(0,0,0,.12)' }} />
          {a.label}
        </ButtonBase>,
      ])}
    </Box>
  )
}
