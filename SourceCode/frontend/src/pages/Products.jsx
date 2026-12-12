import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Box, TextField, InputAdornment, Chip, Stack, Alert, Button, Typography } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import SearchOffIcon from '@mui/icons-material/SearchOff'
import useApi from '../utils/useApi'
import PageHeader from '../components/PageHeader'
import ProductGrid from '../components/ProductGrid'
import Loading from '../components/Loading'
import EmptyState from '../components/EmptyState'

export default function Products() {
  const [params, setParams] = useSearchParams()
  const category = params.get('category') || ''
  const q = params.get('q') || ''
  const [search, setSearch] = useState(q)

  // Yazmayı bitirince (300 ms) aramayı adrese yaz
  useEffect(() => {
    const t = setTimeout(() => {
      if (search.trim() === q) return
      const next = new URLSearchParams(params)
      if (search.trim()) next.set('q', search.trim())
      else next.delete('q')
      setParams(next, { replace: true })
    }, 300)
    return () => clearTimeout(t)
  }, [search, q, params, setParams])

  const query = new URLSearchParams()
  if (category) query.set('categoryId', category)
  if (q) query.set('q', q)
  const products = useApi(`/products?${query}`)
  const categories = useApi('/categories')

  const selectCategory = (id) => {
    const next = new URLSearchParams(params)
    if (id) next.set('category', id)
    else next.delete('category')
    setParams(next)
  }

  const activeName = categories.data?.find((c) => String(c.id) === category)?.name

  return (
    <>
      <PageHeader
        title={activeName || 'Tüm Ürünler'}
        subtitle="Sana en çok yakışanı bul 💄"
        crumbs={activeName ? [{ label: 'Ürünler', to: '/products' }, { label: activeName }] : [{ label: 'Ürünler' }]}
      />

      <Stack spacing={2} sx={{ mb: 3 }}>
        <TextField
          placeholder="Ürün ya da marka ara..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          slotProps={{
            input: { startAdornment: <InputAdornment position="start"><SearchIcon color="primary" /></InputAdornment> },
            htmlInput: { 'aria-label': 'Ürün ara' },
          }}
          sx={{ bgcolor: 'background.paper', borderRadius: 4, maxWidth: 520 }}
        />
        <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', rowGap: 1 }} role="group" aria-label="Kategori filtresi">
          <Chip label="Tümü" color="primary" variant={category ? 'outlined' : 'filled'} onClick={() => selectCategory('')} />
          {categories.data?.map((c) => (
            <Chip key={c.id} label={c.name} color="primary" variant={category === String(c.id) ? 'filled' : 'outlined'}
              onClick={() => selectCategory(String(c.id))} />
          ))}
        </Stack>
      </Stack>

      {products.loading ? <Loading /> : products.error ? (
        <Alert severity="error" action={<Button onClick={products.reload}>Tekrar dene</Button>}>{products.error}</Alert>
      ) : products.data.length === 0 ? (
        <EmptyState icon={<SearchOffIcon />} title="Ürün bulunamadı" text="Farklı bir arama ya da kategori dene."
          action={<Button variant="outlined" onClick={() => { setSearch(''); setParams({}) }}>Filtreleri temizle</Button>} />
      ) : (
        <>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>{products.data.length} ürün</Typography>
          <Box><ProductGrid products={products.data} /></Box>
        </>
      )}
    </>
  )
}
