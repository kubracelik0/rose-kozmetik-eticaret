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
}
