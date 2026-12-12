import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const WishlistContext = createContext(null)
const KEY = 'rose-wishlist'

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || []
  } catch {
    return []
  }
}

// Favoriler tarayıcıda saklanır (ürün id listesi)
export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(load)

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(ids))
  }, [ids])

  const toggle = useCallback(
    (id) => {
      const adding = !ids.includes(id)
      setIds(adding ? [...ids, id] : ids.filter((x) => x !== id))
      return adding
    },
    [ids],
  )

  const value = useMemo(() => ({ ids, count: ids.length, has: (id) => ids.includes(id), toggle }), [ids, toggle])
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export const useWishlist = () => useContext(WishlistContext)
