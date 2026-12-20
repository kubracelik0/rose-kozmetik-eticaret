import { useEffect, useId, useRef, useState } from 'react'
import { Link as RouterLink, useNavigate } from 'react-router-dom'
import { Box, ButtonBase, Chip, ClickAwayListener, Collapse, Container, IconButton, InputBase, Stack, Typography } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import CloseIcon from '@mui/icons-material/Close'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import useApi from '../utils/useApi'
import { formatPrice } from '../utils/format'
import { matchesQuery } from '../utils/search'
import ProductImage from './ProductImage'
import { palette } from '../theme/theme'

const MAX = 6
const POPULAR = ['Pillow Talk', 'Dior', 'Serum', 'Hair']
const shopUrl = (q) => `/products?q=${encodeURIComponent(q.trim())}`

// Menünün altında açılan arama paneli: yazdıkça ürünleri gösterir, Enter mağazada tüm sonuçları açar.
// Panel kapanınca içi tamamen kaldırılır, böylece her açılışta boş başlar.
export default function NavSearch({ open, onClose, toggleRef }) {
  return (
    <Collapse in={open} timeout={220} unmountOnExit>
      <SearchPanel onClose={onClose} toggleRef={toggleRef} />
    </Collapse>
  )
}

function SearchPanel({ onClose, toggleRef }) {
  const navigate = useNavigate()
  const listId = useId()
  const inputRef = useRef(null)
  const [text, setText] = useState('')
  const [active, setActive] = useState(-1)
  const products = useApi('/products') // ürünler panel açılınca yüklenir

  const q = text.trim()
  const results = q && products.data ? products.data.filter((p) => matchesQuery(p, q)) : []
  const shown = results.slice(0, MAX)
  const rows = q ? shown.length + 1 : 0 // son satır: "tüm sonuçlar"

  // Açılınca yazı kutusuna odaklan
  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 60)
    return () => clearTimeout(t)
  }, [])

  const close = (refocus = true) => {
    onClose()
    if (refocus) toggleRef.current?.focus()
  }
  const go = (url) => {
    navigate(url)
    close(false)
  }
  const allUrl = results.length ? shopUrl(q) : '/products'
  const pick = (i) => go(i >= 0 && i < shown.length ? `/products/${shown[i].id}` : i === shown.length ? allUrl : shopUrl(q))

  const onKeyDown = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); close() }
    else if (e.key === 'ArrowDown' && rows) { e.preventDefault(); setActive((a) => (a + 1) % rows) }
    else if (e.key === 'ArrowUp' && rows) { e.preventDefault(); setActive((a) => (a <= 0 ? rows - 1 : a - 1)) }
    else if (e.key === 'Enter' && q) { e.preventDefault(); pick(active) }
  }

  const rowSx = (on) => ({ width: '100%', justifyContent: 'flex-start', textAlign: 'left', gap: 1.5, px: 1.25, py: 1, borderRadius: 3,
    bgcolor: on ? palette.blush : 'transparent', transition: 'background-color .15s', '&:hover': { bgcolor: palette.blush } })

  const message = (t) => <Typography color="text.secondary" sx={{ px: 1.25, py: 1.5 }}>{t}</Typography>

  return (
    <ClickAwayListener onClickAway={(e) => { if (!toggleRef.current?.contains(e.target)) close(false) }}>
        <Box sx={{ borderTop: `1px solid ${palette.line}`, bgcolor: 'background.default', boxShadow: '0 14px 28px rgba(224,25,122,.10)' }}>
          <Container maxWidth="md" sx={{ py: { xs: 1.5, md: 2.5 } }}>
            <Box role="search" sx={{ display: 'flex', alignItems: 'center', gap: 1, px: 2, py: { xs: 0.75, md: 1 }, borderRadius: 999,
              bgcolor: 'background.paper', border: '2px solid var(--fuchsia)', boxShadow: '0 4px 0 var(--c-checker)' }}>
              <SearchIcon sx={{ color: 'var(--fuchsia)' }} />
              <InputBase inputRef={inputRef} value={text} placeholder="Search lipstick, serum, Dior…" onKeyDown={onKeyDown}
                onChange={(e) => { setText(e.target.value); setActive(-1) }}
                inputProps={{ 'aria-label': 'Search products', role: 'combobox', 'aria-expanded': Boolean(q), 'aria-controls': listId, 'aria-autocomplete': 'list',
                  'aria-activedescendant': active >= 0 ? `${listId}-${active}` : undefined, enterKeyHint: 'search' }}
                sx={{ flexGrow: 1, fontSize: { xs: 16, md: 17 }, fontWeight: 500 }} />
              <IconButton size="small" onClick={() => (text ? (setText(''), inputRef.current?.focus()) : close())} aria-label={text ? 'Clear search' : 'Close search'}>
                <CloseIcon fontSize="small" />
              </IconButton>
            </Box>

            <Box id={listId} role="listbox" aria-label="Search suggestions" sx={{ mt: 1.5, maxHeight: { xs: '60vh', md: 'none' }, overflowY: 'auto' }}>
              {!q ? (
                <Stack direction="row" spacing={1} sx={{ alignItems: 'center', flexWrap: 'wrap', rowGap: 1, px: 0.5 }}>
                  <Typography variant="body2" color="text.secondary" sx={{ mr: 0.5 }}>Popular:</Typography>
                  {POPULAR.map((w) => (
                    <Chip key={w} label={w} onClick={() => { setText(w); inputRef.current?.focus() }}
                      sx={{ bgcolor: palette.blush, fontWeight: 600, '&:hover': { bgcolor: palette.pink } }} />
                  ))}
                </Stack>
              ) : products.loading ? message('Finding pretty things…') : products.error ? message('Search isn’t available right now. Please try again.') : (
                <>
                  {shown.length === 0 && message(`No products found for “${q}”`)}
                  {shown.map((p, i) => (
                    <ButtonBase key={p.id} id={`${listId}-${i}`} role="option" aria-selected={active === i} component={RouterLink} to={`/products/${p.id}`}
                      onClick={() => close(false)} onMouseEnter={() => setActive(i)} sx={rowSx(active === i)}>
                      <Box sx={{ width: 48, flexShrink: 0 }}><ProductImage src={p.imageUrl} alt="" label={null} bg="transparent" rounded={8} /></Box>
                      <Box sx={{ minWidth: 0, flexGrow: 1 }}>
                        <Typography noWrap sx={{ fontFamily: 'var(--font-editorial)', fontWeight: 700, fontSize: 16 }}>{p.name}</Typography>
                        <Typography variant="body2" color="text.secondary" noWrap>{p.brand} · {p.categoryName}</Typography>
                      </Box>
                      <Typography variant="body2" sx={{ fontWeight: 700, display: { xs: 'none', sm: 'block' } }}>{formatPrice(p.price)}</Typography>
                    </ButtonBase>
                  ))}
                  <ButtonBase id={`${listId}-${shown.length}`} role="option" aria-selected={active === shown.length} onClick={() => go(allUrl)}
                    onMouseEnter={() => setActive(shown.length)} sx={{ ...rowSx(active === shown.length), mt: 0.5, color: 'var(--fuchsia)', fontWeight: 700 }}>
                    {results.length > 0 ? `See all ${results.length} result${results.length === 1 ? '' : 's'} for “${q}”` : 'Shop all products'}
                    <ArrowForwardIcon fontSize="small" />
                  </ButtonBase>
                </>
              )}
            </Box>
          </Container>
        </Box>
    </ClickAwayListener>
  )
}
