import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const CartContext = createContext(null)
const KEY = 'rose-cart'

function loadCart() {
  try {
    const items = JSON.parse(localStorage.getItem(KEY)) || []
    // Eski sepetlerde kalan .jpg ürün görselleri artık şeffaf .webp
    return items.map((i) => ({ ...i, imageUrl: i.imageUrl?.replace(/^(\/images\/products\/.+)\.jpg$/, '$1.webp') }))
  } catch {
    return []
  }
}

// Ürün eklenmiş yeni listeyi ve gerçekten eklenen adedi verir; stok sınırını aşmaz
function withProduct(items, product, quantity) {
  const existing = items.find((i) => i.productId === product.id)
  const current = existing?.quantity ?? 0
  const total = Math.min(current + quantity, product.stock)
  if (total <= current) return { next: items, added: 0 }
  const item = {
    productId: product.id,
    name: product.name,
    brand: product.brand,
    price: product.price,
    imageUrl: product.imageUrl,
    stock: product.stock,
    quantity: total,
  }
  return { next: existing ? items.map((i) => (i.productId === product.id ? item : i)) : [...items, item], added: total - current }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart)
  const [drawerOpen, setDrawerOpen] = useState(false)

  // Sepet tarayıcıda saklanır, sayfa yenilense de kaybolmaz
  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(items))
  }, [items])

  // Ürünü sepete ekler; stoktan fazlasına izin vermez. Eklenen gerçek adedi döndürür.
  const addItem = useCallback(
    (product, quantity = 1) => {
      const { next, added } = withProduct(items, product, quantity)
      if (added > 0) setItems(next)
      return added
    },
    [items],
  )

  // Birden fazla ürünü birer adet, tek seferde ekler. Kaç ürünün eklendiğini döndürür.
  const addItems = useCallback(
    (products) => {
      let list = items
      let count = 0
      for (const product of products) {
        const { next, added } = withProduct(list, product, 1)
        list = next
        count += added
      }
      if (count > 0) setItems(list)
      return count
    },
    [items],
  )

  const updateQuantity = useCallback((productId, quantity) => {
    setItems((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity: Math.max(1, Math.min(quantity, i.stock)) } : i)),
    )
  }, [])

  const removeItem = useCallback((productId) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId))
  }, [])

  const clear = useCallback(() => setItems([]), [])
  const openDrawer = useCallback(() => setDrawerOpen(true), [])
  const closeDrawer = useCallback(() => setDrawerOpen(false), [])

  const value = useMemo(() => {
    const count = items.reduce((s, i) => s + i.quantity, 0)
    const total = items.reduce((s, i) => s + Number(i.price) * i.quantity, 0)
    return { items, count, total, addItem, addItems, updateQuantity, removeItem, clear, drawerOpen, openDrawer, closeDrawer }
  }, [items, addItem, addItems, updateQuantity, removeItem, clear, drawerOpen, openDrawer, closeDrawer])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
