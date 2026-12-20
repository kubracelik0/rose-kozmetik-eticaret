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
      const existing = items.find((i) => i.productId === product.id)
      const current = existing?.quantity ?? 0
      const next = Math.min(current + quantity, product.stock)
      const added = next - current
      if (added <= 0) return 0
      const item = {
        productId: product.id,
        name: product.name,
        brand: product.brand,
        price: product.price,
        imageUrl: product.imageUrl,
        stock: product.stock,
        quantity: next,
      }
      setItems(existing ? items.map((i) => (i.productId === product.id ? item : i)) : [...items, item])
      return added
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
    return { items, count, total, addItem, updateQuantity, removeItem, clear, drawerOpen, openDrawer, closeDrawer }
  }, [items, addItem, updateQuantity, removeItem, clear, drawerOpen, openDrawer, closeDrawer])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
