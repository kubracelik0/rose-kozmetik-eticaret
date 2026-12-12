const priceFormatter = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'TRY', currencyDisplay: 'narrowSymbol' })
const dateFormatter = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short' })

export const formatPrice = (value) => priceFormatter.format(Number(value ?? 0))
export const formatDate = (value) => (value ? dateFormatter.format(new Date(value)) : '')

// API hatasından kullanıcıya gösterilecek mesajı çıkarır
export function apiError(err, fallback = 'Something went wrong. Please try again.') {
  if (!err?.response) return "We couldn't reach the server. Is the backend running?"
  const data = err.response.data
  if (err.response.status === 401) return 'Please sign in to continue.'
  if (err.response.status === 403) return "You don't have permission to do that."
  if (data?.details && typeof data.details === 'object') return Object.values(data.details).join(' • ')
  return data?.message || fallback
}

export const ORDER_STATUS = {
  PREPARING: { label: 'Preparing', color: 'warning', step: 0 },
  SHIPPED: { label: 'Shipped', color: 'info', step: 1 },
  DELIVERED: { label: 'Delivered', color: 'success', step: 2 },
  CANCELLED: { label: 'Cancelled', color: 'default', step: -1 },
}

export const LOW_STOCK = 5
