import { useEffect, useMemo, useRef, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Box, Container, TextField, InputAdornment, Chip, Stack, Alert, Button, Typography, MenuItem, Skeleton } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import useApi from '../utils/useApi'
import { matchesQuery } from '../utils/search'
import PageHeader from '../components/PageHeader'
import ProductGrid from '../components/ProductGrid'
import EmptyState from '../components/EmptyState'
import { palette } from '../theme/theme'

const SORTS = {
  featured: { label: 'Featured', fn: (a, b) => Number(b.bestseller) - Number(a.bestseller) || b.id - a.id },
  priceAsc: { label: 'Price: low to high', fn: (a, b) => a.price - b.price },
  priceDesc: { label: 'Price: high to low', fn: (a, b) => b.price - a.price },
  rating: { label: 'Top rated', fn: (a, b) => b.averageRating - a.averageRating || b.reviewCount - a.reviewCount },
  name: { label: 'Name: A–Z', fn: (a, b) => a.name.localeCompare(b.name) },
}

const BLURBS = {
  Makeup: 'Easy, buildable colour that looks like you — just a little more awake.',
  Skincare: 'The routine your skin has been asking for. Hydrate, protect, glow.',
  Fragrance: 'Soft, wearable scents for every mood.',
  Haircare: 'Shiny, healthy hair without the 12-step routine.',
}

export default function Products() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || ''
  const q = params.get('q') || ''
  const sort = params.get('sort') || 'featured'
  const [search, setSearch] = useState(q)
  const pushed = useRef(q)

  // Adres dışarıdan değişirse (ör. menüdeki arama) kutudaki yazıyı da güncelle
  useEffect(() => {
    if (q !== pushed.current) { pushed.current = q; setSearch(q) }
  }, [q])

  // Yazmayı bitirince (300 ms) aramayı adrese yaz
  useEffect(() => {
    const t = setTimeout(() => {
      if (search.trim() === q) return
      pushed.current = search.trim()
      const next = new URLSearchParams(params)
      if (search.trim()) next.set('q', search.trim())
      else next.delete('q')
      setParams(next, { replace: true })
    }, 300)
    return () => clearTimeout(t)
  }, [search, q, params, setParams])

  const query = new URLSearchParams()
  if (category) query.set('categoryId', category)
  const products = useApi(`/products?${query}`)
  const categories = useApi('/categories')

  const setParam = (key, value) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value)
    else next.delete(key)
    setParams(next)
  }

  const activeName = categories.data?.find((c) => String(c.id) === category)?.name
  const sorted = useMemo(() => (products.data ? products.data.filter((p) => matchesQuery(p, q)).sort(SORTS[sort]?.fn || SORTS.featured.fn) : []), [products.data, sort, q])

  return (
    <>
      <Box sx={{ bgcolor: palette.blush }}>
        <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }} className="fade-in">
          <PageHeader
            crumbs={activeName ? [{ label: 'Shop', to: '/products' }, { label: activeName }] : [{ label: 'Shop' }]}
            title={activeName || 'Shop all'}
            subtitle={BLURBS[activeName] || 'Everything we make, all in one place.'}
          />
          <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', rowGap: 1 }} role="group" aria-label="Filter by category">
            <Chip label="All" onClick={() => setParam('category', '')} variant={category ? 'outlined' : 'filled'}
              sx={category ? { bgcolor: 'background.paper', borderColor: 'background.paper' } : { bgcolor: 'text.primary', color: 'background.paper', '&:hover': { bgcolor: 'text.primary' } }} />
            {categories.data?.map((c) => {
              const on = category === String(c.id)
              return (
                <Chip key={c.id} label={c.name} onClick={() => setParam('category', String(c.id))} aria-pressed={on}
                  sx={on ? { bgcolor: 'var(--fuchsia-fill)', color: '#fff', '&:hover': { bgcolor: '#C8156C' } } : { bgcolor: 'background.paper' }} />
              )
            })}
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: { xs: 3, md: 5 } }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2} sx={{ mb: 4, justifyContent: 'space-between', alignItems: { sm: 'center' } }}>
          <TextField
            placeholder="Search products or brands"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            size="small"
            slotProps={{
              input: { startAdornment: <InputAdornment position="start"><SearchIcon fontSize="small" /></InputAdornment>, sx: { borderRadius: 999 } },
              htmlInput: { 'aria-label': 'Search products' },
            }}
            sx={{ width: { xs: '100%', sm: 340 } }}
          />
          <Stack direction="row" spacing={2} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
            <Typography variant="body2" color="text.secondary">{products.data ? `${sorted.length} product${sorted.length === 1 ? '' : 's'}` : ''}</Typography>
            <TextField select size="small" label="Sort by" value={sort} onChange={(e) => setParam('sort', e.target.value === 'featured' ? '' : e.target.value)} sx={{ minWidth: 190 }}>
              {Object.entries(SORTS).map(([k, v]) => <MenuItem key={k} value={k}>{v.label}</MenuItem>)}
            </TextField>
          </Stack>
        </Stack>

        {products.loading ? (
          <Box sx={{ display: 'grid', gap: 3, gridTemplateColumns: { xs: '1fr 1fr', md: 'repeat(4, 1fr)' } }}>
            {Array.from({ length: 8 }).map((_, i) => <Skeleton key={i} variant="rounded" sx={{ aspectRatio: '1', height: 'auto', borderRadius: 3 }} />)}
          </Box>
        ) : products.error ? (
          <Alert severity="error" action={<Button color="inherit" onClick={products.reload}>Try again</Button>}>{products.error}</Alert>
        ) : sorted.length === 0 ? (
          <EmptyState icon={<SearchIcon />} title={q ? `No products found for “${q}”` : 'Nothing here (yet)'}
            text={q ? 'Check the spelling or try a brand, like Dior or Rare Beauty.' : 'Try a different search or category.'}
            action={<Button variant="contained" onClick={() => { setSearch(''); setParams({}) }}>Shop all</Button>} />
        ) : (
          <ProductGrid products={sorted} />
        )}
      </Container>
    </>
  )
}
