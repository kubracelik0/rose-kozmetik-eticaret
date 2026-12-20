import { useRef, useState } from 'react'
import { Box, TextField, Button, MenuItem, InputAdornment, Stack, Typography, FormControlLabel, Switch, Link, Chip } from '@mui/material'
import CloudUploadOutlinedIcon from '@mui/icons-material/CloudUploadOutlined'
import api from '../../api/axios'
import useApi from '../../utils/useApi'
import { useNotify } from '../../context/SnackbarContext'
import { apiError, formatPrice } from '../../utils/format'
import ProductImage from '../../components/ProductImage'
import { SKIN_TYPES } from '../../utils/skinTypes'
import { palette } from '../../theme/theme'

const EMPTY = { name: '', brand: '', description: '', howToUse: '', price: '', stock: '', imageUrl: '', categoryId: '', bestseller: false, skinTypes: [] }
const TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const MAX_MB = 5

function validate(f) {
  const e = {}
  if (f.name.trim().length < 2) e.name = 'Name must be at least 2 characters'
  if (!(Number(f.price) > 0)) e.price = 'Price must be greater than 0'
  if (f.stock === '' || !Number.isInteger(Number(f.stock)) || Number(f.stock) < 0) e.stock = 'Stock must be a whole number of 0 or more'
  if (!f.categoryId) e.categoryId = 'Please choose a category'
  if (f.imageUrl && !/^(https?:\/\/|\/images\/|\/uploads\/)/.test(f.imageUrl.trim())) e.imageUrl = 'Use an https:// link, an /images/... path, or upload a file'
  return e
}

export default function AddProduct({ onDone }) {
  const notify = useNotify()
  const categories = useApi('/categories')
  const fileRef = useRef(null)
  const [form, setForm] = useState(EMPTY)
  const [touched, setTouched] = useState({})
  const [saving, setSaving] = useState(false)
  const [uploading, setUploading] = useState(false)
  const errors = validate(form)

  const field = (name) => ({
    value: form[name],
    onChange: (e) => setForm({ ...form, [name]: e.target.value }),
    onBlur: () => setTouched({ ...touched, [name]: true }),
    error: touched[name] && !!errors[name],
    helperText: touched[name] && errors[name],
    fullWidth: true,
  })

  const upload = async (e) => {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    if (!TYPES.includes(file.type)) return notify('Please choose a JPG, PNG, WEBP or GIF image', 'error')
    if (file.size > MAX_MB * 1024 * 1024) return notify(`Image must be smaller than ${MAX_MB} MB`, 'error')
    const body = new FormData()
    body.append('file', file)
    setUploading(true)
    try {
      const { data } = await api.post('/uploads', body)
      setForm((f) => ({ ...f, imageUrl: data.url }))
      notify('Image uploaded')
    } catch (err) {
      notify(apiError(err), 'error')
    } finally {
      setUploading(false)
    }
  }

  const submit = async (e) => {
    e.preventDefault()
    setTouched(Object.fromEntries(Object.keys(EMPTY).map((k) => [k, true])))
    if (Object.keys(errors).length) return
    setSaving(true)
    try {
      const { data } = await api.post('/products', {
        name: form.name.trim(),
        brand: form.brand.trim() || null,
        description: form.description.trim() || null,
        howToUse: form.howToUse.trim() || null,
        price: Number(form.price),
        stock: Number(form.stock),
        categoryId: Number(form.categoryId),
        imageUrl: form.imageUrl.trim() || null,
        bestseller: form.bestseller,
        skinTypes: form.skinTypes,
      })
      notify(`“${data.name}” added to the shop`)
      setForm(EMPTY)
      setTouched({})
      onDone?.()
    } catch (err) {
      notify(apiError(err), 'error')
    } finally {
      setSaving(false)
    }
  }

  const category = (categories.data || []).find((c) => c.id === form.categoryId)

  return (
    <Box sx={{ display: 'grid', gap: { xs: 4, lg: 6 }, gridTemplateColumns: { xs: '1fr', lg: '1.7fr 1fr' }, alignItems: 'start' }}>
      <Stack component="form" spacing={2.25} onSubmit={submit} noValidate>
        <TextField label="Product name" required {...field('name')} slotProps={{ htmlInput: { maxLength: 150 } }} />
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField label="Brand" {...field('brand')} slotProps={{ htmlInput: { maxLength: 100 } }} />
          <TextField select label="Category" required {...field('categoryId')}>
            {(categories.data || []).map((c) => <MenuItem key={c.id} value={c.id}>{c.name}</MenuItem>)}
          </TextField>
        </Stack>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          <TextField label="Price" type="number" required {...field('price')}
            slotProps={{ input: { startAdornment: <InputAdornment position="start">₺</InputAdornment> }, htmlInput: { min: 0, step: '0.01' } }} />
          <TextField label="Stock" type="number" required {...field('stock')} slotProps={{ htmlInput: { min: 0, step: 1 } }} />
        </Stack>

        <Box sx={{ border: '1px dashed', borderColor: palette.rose, borderRadius: 3, p: 2.5, bgcolor: palette.blush }}>
          <Typography sx={{ fontWeight: 600 }}>Product image</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5 }}>Upload a JPG, PNG or WEBP (max {MAX_MB} MB) — or paste a link / path below.</Typography>
          <input ref={fileRef} type="file" accept={TYPES.join(',')} hidden onChange={upload} />
          <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ alignItems: { sm: 'flex-start' } }}>
            <Button variant="contained" startIcon={<CloudUploadOutlinedIcon />} onClick={() => fileRef.current?.click()} loading={uploading} sx={{ flexShrink: 0 }}>
              Upload image
            </Button>
            <TextField size="small" label="…or image URL / path" placeholder="/images/products/my-product.webp" {...field('imageUrl')}
              sx={{ '& .MuiOutlinedInput-root': { bgcolor: 'background.paper' } }} />
          </Stack>
          {form.imageUrl && (
            <Link component="button" type="button" variant="body2" color="text.secondary" sx={{ mt: 1 }}
              onClick={() => setForm({ ...form, imageUrl: '' })}>Remove image</Link>
          )}
        </Box>

        <TextField label="Description" multiline minRows={4} {...field('description')} slotProps={{ htmlInput: { maxLength: 2000 } }} />
        <TextField label="How to use" multiline minRows={3} {...field('howToUse')} slotProps={{ htmlInput: { maxLength: 2000 } }} />
        <TextField select label="Good for skin types (optional)" fullWidth value={form.skinTypes}
          onChange={(e) => setForm({ ...form, skinTypes: e.target.value })} helperText="Used by the skin quiz to recommend this product"
          slotProps={{ select: { multiple: true, renderValue: (v) => v.map((k) => SKIN_TYPES[k].label).join(', ') } }}>
          {Object.entries(SKIN_TYPES).map(([k, s]) => <MenuItem key={k} value={k}>{s.emoji} {s.label}</MenuItem>)}
        </TextField>
        <FormControlLabel control={<Switch checked={form.bestseller} onChange={(e) => setForm({ ...form, bestseller: e.target.checked })} />}
          label="Mark as bestseller" />
        <Box>
          <Button type="submit" variant="contained" size="large" loading={saving}>Add product</Button>
        </Box>
      </Stack>

      <Box sx={{ position: { lg: 'sticky' }, top: { lg: 96 } }}>
        <Typography variant="overline" color="text.secondary">Live preview</Typography>
        <Box sx={{ maxWidth: 300, mt: 1 }}>
          <Box sx={{ position: 'relative' }}>
            <ProductImage key={form.imageUrl} src={errors.imageUrl ? '' : form.imageUrl.trim()} alt={form.name || 'Product preview'} />
            {form.bestseller && <Chip label="Bestseller" size="small" sx={{ position: 'absolute', top: 12, left: 12, bgcolor: 'background.paper', fontWeight: 600 }} />}
          </Box>
          <Typography variant="overline" color="text.secondary" sx={{ display: 'block', mt: 1.5 }}>{form.brand || category?.name || 'Brand'}</Typography>
          <Typography sx={{ fontWeight: 600 }}>{form.name || 'Product name'}</Typography>
          <Typography color="text.secondary" variant="body2" noWrap>{form.description.split('.')[0] || 'Short description'}</Typography>
          <Typography sx={{ mt: 0.5, fontWeight: 500 }}>{Number(form.price) > 0 ? formatPrice(form.price) : '₺0.00'}</Typography>
        </Box>
      </Box>
    </Box>
  )
}
