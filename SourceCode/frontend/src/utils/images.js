// Görsel adreslerini çözer:
//  - "/uploads/..."  -> admin'in yüklediği dosya, arka uçtan sunulur
//  - "/images/..."   -> frontend/public/images içindeki dosya
//  - "http(s)://..." -> olduğu gibi
const API_ORIGIN = (import.meta.env.VITE_API_URL || 'http://localhost:8080/api').replace(/\/api\/?$/, '')

export function resolveImage(url) {
  if (!url) return ''
  if (url.startsWith('/uploads/')) return API_ORIGIN + url
  return url
}

export const SITE_IMAGES = {
  promo: '/images/products/miss-dior-blooming-bouquet.webp',
  category: (name) => `/images/categories/${slugify(name)}.jpg`,
}

export function slugify(text = '') {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}
