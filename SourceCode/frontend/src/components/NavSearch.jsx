import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { Link as RouterLink, useLocation, useNavigate } from 'react-router-dom'
import { Box, ButtonBase, ClickAwayListener, IconButton, InputBase, Tooltip, Typography, useMediaQuery } from '@mui/material'
import { keyframes } from '@mui/material/styles'
import SearchIcon from '@mui/icons-material/Search'
import CloseIcon from '@mui/icons-material/Close'
import useApi from '../utils/useApi'
import { matchesQuery } from '../utils/search'
import ProductImage from './ProductImage'
import { palette } from '../theme/theme'

const MAX = 5
const shopUrl = (q) => `/products?q=${encodeURIComponent(q.trim())}`
const grow = keyframes`from { opacity: 0; transform: scaleX(.6) } to { opacity: 1; transform: none }`
const drop = keyframes`from { opacity: 0; transform: translateY(-4px) } to { opacity: 1; transform: none }`

// Menüdeki arama: büyütece basınca hemen yanında küçük bir kutu açılır, altında birkaç öneri çıkar.
// Telefonda kutu menü satırının üstüne açılır, sayfa aşağı kaymaz.
export default function NavSearch({ navRef }) {
  const { pathname } = useLocation()
  const mobile = useMediaQuery((t) => t.breakpoints.down('md'))
  const btnRef = useRef(null)
  const [open, setOpen] = useState(false)
  const [width, setWidth] = useState(250)

  // Sayfa değişince kutu kapanır
  const [lastPath, setLastPath] = useState(pathname)
  if (pathname !== lastPath) {
    setLastPath(pathname)
    setOpen(false)
  }

  // Bilgisayarda kutu, menü yazılarıyla büyüteç arasındaki boşluğa sığacak genişlikte açılır
  useLayoutEffect(() => {
    if (!open || mobile) return
    const last = navRef.current?.lastElementChild?.getBoundingClientRect().right ?? 0
    const free = btnRef.current.getBoundingClientRect().left - last - 16
    setWidth(Math.max(150, Math.min(260, free)))
  }, [open, mobile, navRef])

  const close = (refocus = true) => {
    setOpen(false)
    if (refocus) btnRef.current?.focus()
  }

  return (
    <Box sx={{ position: { md: 'relative' }, display: 'inline-flex' }}>
      {open && (
        <SearchBox mobile={mobile} width={width} onClose={close} btnRef={btnRef} />
      )}
      <Tooltip title={open ? 'Close search' : 'Search'}>
        <IconButton ref={btnRef} onClick={() => (open ? close() : setOpen(true))} aria-label={open ? 'Close search' : 'Search products'} aria-expanded={open}
          sx={open ? { bgcolor: 'background.paper', display: { xs: 'none', md: 'inline-flex' } } : undefined}>
          {open ? <CloseIcon /> : <SearchIcon />}
        </IconButton>
      </Tooltip>
    </Box>
  )
}

function SearchBox({ mobile, width, onClose, btnRef }) {
  const navigate = useNavigate()
  const listId = useId()
  const inputRef = useRef(null)
  const [text, setText] = useState('')
  const [active, setActive] = useState(-1)
  const products = useApi('/products')

  const q = text.trim()
  const results = q && products.data ? products.data.filter((p) => matchesQuery(p, q)) : []
  const shown = results.slice(0, MAX)
  const rows = q ? shown.length + 1 : 0 // son satır: "tüm sonuçlar"
  const allUrl = results.length ? shopUrl(q) : '/products'

  useEffect(() => {
    const t = setTimeout(() => inputRef.current?.focus(), 30)
    return () => clearTimeout(t)
  }, [])

  const go = (url) => {
    navigate(url)
    onClose(false)
  }
  const pick = (i) => go(i >= 0 && i < shown.length ? `/products/${shown[i].id}` : i === shown.length ? allUrl : shopUrl(q))
  const onKeyDown = (e) => {
    if (e.key === 'Escape') { e.preventDefault(); onClose() }
    else if (e.key === 'ArrowDown' && rows) { e.preventDefault(); setActive((a) => (a + 1) % rows) }
    else if (e.key === 'ArrowUp' && rows) { e.preventDefault(); setActive((a) => (a <= 0 ? rows - 1 : a - 1)) }
    else if (e.key === 'Enter' && q) { e.preventDefault(); pick(active) }
  }

  const rowSx = (on) => ({ width: '100%', justifyContent: 'flex-start', textAlign: 'left', gap: 1.25, px: 1, py: 0.75, borderRadius: 2,
    bgcolor: on ? palette.blush : 'transparent', '&:hover': { bgcolor: palette.blush } })
  const note = (t) => <Typography variant="body2" color="text.secondary" sx={{ px: 1, py: 1 }}>{t}</Typography>

  return (
    <ClickAwayListener onClickAway={(e) => { if (!btnRef.current?.contains(e.target)) onClose(false) }}>
      <Box role="search" sx={mobile
        ? { position: 'absolute', left: 8, right: 8, top: '50%', transform: 'translateY(-50%)', zIndex: 2 }
        : { position: 'absolute', right: 'calc(100% + 4px)', top: '50%', mt: '-20px', width, zIndex: 2 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75, height: 40, pl: 1.5, pr: 0.5, borderRadius: 999, bgcolor: 'background.paper',
          border: '1.5px solid var(--fuchsia)', boxShadow: '0 4px 14px rgba(224,25,122,.12)', transformOrigin: 'right center', animation: `${grow} .18s ease-out` }}>
          <SearchIcon sx={{ fontSize: 19, color: 'var(--fuchsia)' }} />
          <InputBase inputRef={inputRef} value={text} placeholder="Search products" onKeyDown={onKeyDown}
            onChange={(e) => { setText(e.target.value); setActive(-1) }}
            inputProps={{ 'aria-label': 'Search products', role: 'combobox', 'aria-expanded': Boolean(q), 'aria-controls': listId, 'aria-autocomplete': 'list',
              'aria-activedescendant': active >= 0 ? `${listId}-${active}` : undefined, enterKeyHint: 'search' }}
            sx={{ flexGrow: 1, fontSize: { xs: 16, md: 14.5 }, '& input': { py: 0 } }} />
          {mobile && (
            <IconButton size="small" onClick={() => onClose()} aria-label="Close search"><CloseIcon fontSize="small" /></IconButton>
          )}
        </Box>

        {q && (
          <Box id={listId} role="listbox" aria-label="Search suggestions"
            sx={{ position: 'absolute', top: 'calc(100% + 6px)', right: 0, width: mobile ? '100%' : Math.max(width, 300), p: 0.75, borderRadius: 3,
              bgcolor: 'background.paper', border: `1px solid ${palette.line}`, boxShadow: '0 10px 24px rgba(224,25,122,.14)', animation: `${drop} .15s ease-out` }}>
            {products.loading ? note('Searching…') : products.error ? note('Search isn’t available right now.') : (
              <>
                {shown.length === 0 && note(`No products found for “${q}”`)}
                {shown.map((p, i) => (
                  <ButtonBase key={p.id} id={`${listId}-${i}`} role="option" aria-selected={active === i} component={RouterLink} to={`/products/${p.id}`}
                    onClick={() => onClose(false)} onMouseEnter={() => setActive(i)} sx={rowSx(active === i)}>
                    <Box sx={{ width: 34, flexShrink: 0 }}><ProductImage src={p.imageUrl} alt="" label={null} bg="transparent" rounded={6} /></Box>
                    <Box sx={{ minWidth: 0 }}>
                      <Typography noWrap sx={{ fontSize: 13.5, fontWeight: 600, lineHeight: 1.3 }}>{p.name}</Typography>
                      <Typography noWrap sx={{ fontSize: 12, color: 'text.secondary' }}>{p.brand}</Typography>
                    </Box>
                  </ButtonBase>
                ))}
                <ButtonBase id={`${listId}-${shown.length}`} role="option" aria-selected={active === shown.length} onClick={() => go(allUrl)}
                  onMouseEnter={() => setActive(shown.length)} sx={{ ...rowSx(active === shown.length), fontSize: 13, fontWeight: 700, color: 'var(--fuchsia)' }}>
                  {results.length > 0 ? `See all ${results.length} result${results.length === 1 ? '' : 's'} →` : 'Shop all products →'}
                </ButtonBase>
              </>
            )}
          </Box>
        )}
      </Box>
    </ClickAwayListener>
  )
}
