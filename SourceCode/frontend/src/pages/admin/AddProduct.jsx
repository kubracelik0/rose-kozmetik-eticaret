import { useState } from 'react'
import { Box, TextField, Button, MenuItem, InputAdornment, Stack, Typography } from '@mui/material'
import api from '../../api/axios'
import useApi from '../../utils/useApi'
import { useNotify } from '../../context/SnackbarContext'
import { apiError } from '../../utils/format'
import ProductImage from '../../components/ProductImage'

const EMPTY = { name: '', brand: '', description: '', price: '', stock: '', imageUrl: '', categoryId: '' }

function validate(f) {
  const e = {}
  if (f.name.trim().length < 2) e.name = 'Ürün adı en az 2 karakter olmalı'
  if (!(Number(f.price) > 0)) e.price = "Fiyat 0'dan büyük olmalı"
  if (f.stock === '' || !Number.isInteger(Number(f.stock)) || Number(f.stock) < 0) e.stock = 'Stok 0 veya daha büyük bir tam sayı olmalı'
  if (!f.categoryId) e.categoryId = 'Kategori seçmelisin'
  if (f.imageUrl && !/^https?:\/\//.test(f.imageUrl)) e.imageUrl = 'Adres http:// ya da https:// ile başlamalı'
  return e
}

export default function AddProduct({ onDone }) {
  const notify = useNotify()
  const categories = useApi('/categories')
  const [form, setForm] = useState(EMPTY)
  const [touched, setTouched] = useState({})
  const [saving, setSaving] = useState(false)
  const errors = validate(form)

  const field = (name) => ({
    value: form[name],
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
    onBlur: () => setTouched({ ...touched, [name]: true }),
    error: touched[name] && !!errors[name],
    helperText: touched[name] && errors[name],
    fullWidth: true,
  })

  const submit = async (e) => {
    e.preventDefault()
    setTouched(Object.fromEntries(Object.keys(EMPTY).map((k) => [k, true])))
    if (Object.keys(errors).length) return
    setSaving(true)
    try {
      const { data } = await api.post('/products', {
        ...form,
        name: form.name.trim(),
        price: Number(form.price),
        stock: Number(form.stock),
        categoryId: Number(form.categoryId),
        imageUrl: form.imageUrl.trim() || null,
      })
      notify(`"${data.name}" eklendi 🎉`)
      setForm(EMPTY)
      setTouched({})
      onDone?.()
    } catch (err) {
      notify(apiError(err), 'error')
    } finally {
      setSaving(false)
    }
  }

  return (
    <Box sx={{ display: 'grid', gap: 4, gridTemplateColumns: { xs: '1fr', md: '2fr 1fr' } }}>
      <Stack component="form" spacing={2} onSubmit={submit} noValidate>
        <TextField label="Ürün adı" required {...field('name')} />
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField label="Marka" {...field('brand')} />
          <TextField select label="Kategori" required {...field('categoryId')}>
            {(categories.data || []).map((c) => <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>)}
          </TextField>
        </Stack>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField label="Fiyat" type="number" required {...field('price')}
            slotProps={{ input: { endAdornment: <InputAdornment position="end">TL</InputAdornment> }, htmlInput: { min: 0, step: '0.01' } }} />
          <TextField label="Stok adedi" type="number" required {...field('stock')} slotProps={{ htmlInput: { min: 0, step: 1 } }} />
        </Stack>
        <TextField label="Görsel adresi (URL)" placeholder="https://..." {...field('imageUrl')} />
        <TextField label="Açıklama" multiline minRows={4} {...field('description')} slotProps={{ htmlInput: { maxLength: 2000 } }} />
        <Box>
          <Button type="submit" variant="contained" size="large" loading={saving}>Ürünü Ekle</Button>
        </Box>
      </Stack>
      <Box>
        <Typography variant="subtitle2" color="text.secondary" gutterBottom>Önizleme</Typography>
        <Box sx={{ borderRadius: 4, overflow: 'hidden', maxWidth: 280 }}>
          <ProductImage key={form.imageUrl} src={/^https?:\/\//.test(form.imageUrl) ? form.imageUrl : ''} alt="Ürün önizleme" />
        </Box>
        <Typography sx={{ mt: 1, fontWeight: 600 }}>{form.name || 'Ürün adı'}</Typography>
        <Typography color="primary.main">{form.price ? `${form.price} TL` : ''}</Typography>
      </Box>
    </Box>
  )
}
