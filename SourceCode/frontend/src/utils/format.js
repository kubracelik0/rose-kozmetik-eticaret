const priceFormatter = new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY' })
const dateFormatter = new Intl.DateTimeFormat('tr-TR', { dateStyle: 'medium', timeStyle: 'short' })

export const formatPrice = (value) => priceFormatter.format(Number(value ?? 0))
export const formatDate = (value) => (value ? dateFormatter.format(new Date(value)) : '')

// API hatasından kullanıcıya gösterilecek mesajı çıkarır
export function apiError(err, fallback = 'Bir hata oluştu, lütfen tekrar deneyin.') {
  if (!err?.response) return 'Sunucuya ulaşılamadı. Arka uç çalışıyor mu?'
  const data = err.response.data
  if (data?.details && typeof data.details === 'object') {
    return Object.values(data.details).join(' • ')
  }
  return data?.message || fallback
}

export const ORDER_STATUS = {
  HAZIRLANIYOR: { label: 'Hazırlanıyor', color: 'warning' },
  KARGODA: { label: 'Kargoda', color: 'info' },
  TESLIM_EDILDI: { label: 'Teslim Edildi', color: 'success' },
  IPTAL: { label: 'İptal', color: 'default' },
}

export const LOW_STOCK = 5
